const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export interface EnquiryPayload {
  subject: string
  replyto: string
  botcheck?: boolean
  fields: Record<string, string>
}

/**
 * Submits a website enquiry form to Web3Forms so it is delivered to the configured recipient email (sales@sourzyn.com).
 */
export async function sendEnquiry({ subject, replyto, botcheck = false, fields }: EnquiryPayload): Promise<void> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()

  if (!accessKey) {
    throw new Error(
      'Email delivery is not configured yet (missing VITE_WEB3FORMS_ACCESS_KEY). Please email sales@sourzyn.com directly.'
    )
  }

  let response: Response
  try {
    response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: 'Sourzyn Website',
        subject,
        replyto,
        botcheck,
        ...fields
      })
    })
  } catch {
    throw new Error('Network error while sending your message. Please check your connection and try again.')
  }

  const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null

  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Unable to send your request right now. Please try again or email sales@sourzyn.com.')
  }
}
