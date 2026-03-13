import { createClient } from "npm:@blinkdotnew/sdk";

// CORS headers - required for browser calls
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, content-type",
};

async function handler(req: Request): Promise<Response> {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  try {
    const projectId = Deno.env.get("BLINK_PROJECT_ID");
    const secretKey = Deno.env.get("BLINK_SECRET_KEY");

    if (!projectId || !secretKey) {
      return new Response(
        JSON.stringify({ error: "Missing config" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const blink = createClient({ projectId, secretKey });
    
    const body = await req.json();
    const { name, email, company, service, message } = body;

    if (!name || !email) {
      return new Response(
        JSON.stringify({ error: "Name and email are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 1. Save to database
    const lead = await blink.db.table('leads').create({
      userId: 'landing_page_lead',
      name,
      email,
      company: company || '',
      service: service || '',
      message: message || '',
    });

    // 2. Send email notification to sales@najmsecure.com
    try {
      await blink.notifications.email({
        to: 'sales@najmsecure.com',
        subject: `New Lead: ${name} from ${company || 'Unknown Company'}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px; overflow: hidden;">
            <div style="background-color: #0D9488; color: white; padding: 20px; text-align: center;">
              <h2 style="margin: 0;">New Lead Inquiry</h2>
            </div>
            <div style="padding: 20px; line-height: 1.6; color: #333;">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Company:</strong> ${company || 'N/A'}</p>
              <p><strong>Service:</strong> ${service || 'N/A'}</p>
              <p><strong>Message:</strong></p>
              <div style="background-color: #f9fafb; padding: 15px; border-radius: 4px; border-left: 4px solid #0D9488;">
                ${message}
              </div>
            </div>
            <div style="background-color: #f3f4f6; color: #666; padding: 15px; text-align: center; font-size: 12px;">
              This inquiry was sent from the NajmSecure Technology website.
            </div>
          </div>
        `,
        text: `New Lead Inquiry\n\nName: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nService: ${service || 'N/A'}\nMessage:\n${message}`
      });
    } catch (emailError) {
      console.error("Error sending email:", emailError);
      // We don't fail the whole request if email fails, as the lead is already saved in DB
    }

    return new Response(JSON.stringify({ success: true, lead }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
}

Deno.serve(handler);
