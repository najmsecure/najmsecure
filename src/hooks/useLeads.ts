import { useState } from 'react'
import { blink } from '../blink/client'

// Generic user_id for landing page (non-authenticated leads)
const LANDING_PAGE_USER_ID = 'landing_page_lead'

export interface Lead {
  id: string
  userId: string
  name: string
  email: string
  company?: string
  service?: string
  message?: string
  createdAt: string
}

export interface LeadInput {
  name: string
  email: string
  company?: string
  service?: string
  message?: string
}

interface LeadRecord {
  id: string
  userId: string
  name: string
  email: string
  company: string
  service: string
  message: string
  createdAt: string
}

export interface UseLeadsReturn {
  submitLead: (lead: LeadInput) => Promise<{ success: boolean; error?: string; lead?: Lead }>
  fetchLeads: () => Promise<Lead[]>
  isLoading: boolean
  error: string | null
}

/**
 * Custom hook for managing leads in the NajmSecure Technology website.
 * 
 * For a landing page (non-authenticated), we use a generic user_id.
 * The hook provides:
 * - submitLead: Save a new lead to the database
 * - fetchLeads: Retrieve all leads (for admin/dashboard use)
 * - isLoading: Loading state for async operations
 * - error: Error message if operations fail
 */
export function useLeads(): UseLeadsReturn {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submitLead = async (lead: LeadInput): Promise<{ success: boolean; error?: string; lead?: Lead }> => {
    setIsLoading(true)
    setError(null)

    try {
      // Use edge function to handle DB save and email notification
      const response = await fetch(SUBMIT_LEAD_FUNCTION_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(lead),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit lead')
      }

      const createdLead = result.lead

      return {
        success: true,
        lead: {
          id: createdLead.id,
          userId: createdLead.userId,
          name: createdLead.name,
          email: createdLead.email,
          company: createdLead.company,
          service: createdLead.service,
          message: createdLead.message,
          createdAt: createdLead.createdAt,
        },
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit lead'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setIsLoading(false)
    }
  }

  const fetchLeads = async (): Promise<Lead[]> => {
    setIsLoading(true)
    setError(null)

    try {
      // Using table() method for custom tables
      const leads = await blink.db.table<LeadRecord>('leads').list({
        where: { userId: LANDING_PAGE_USER_ID },
        orderBy: { createdAt: 'desc' },
      })

      return leads.map((lead) => ({
        id: lead.id,
        userId: lead.userId,
        name: lead.name,
        email: lead.email,
        company: lead.company,
        service: lead.service,
        message: lead.message,
        createdAt: lead.createdAt,
      }))
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch leads'
      setError(errorMessage)
      return []
    } finally {
      setIsLoading(false)
    }
  }

  return {
    submitLead,
    fetchLeads,
    isLoading,
    error,
  }
}
