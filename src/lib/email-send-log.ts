// Records the outcome of an app email in the send log (server code only).
// A log row never decides the send result, so a failed write is only logged.
export type EmailSendLogStatus = 'sent' | 'suppressed' | 'failed'

export async function logEmailSend(
  supabase: any,
  row: {
    templateName: string
    recipientEmail: string
    status: EmailSendLogStatus
    errorMessage?: string
  }
): Promise<void> {
  const { error } = await supabase.from('email_send_log').insert({
    message_id: null,
    template_name: row.templateName,
    recipient_email: row.recipientEmail,
    status: row.status,
    ...(row.errorMessage ? { error_message: row.errorMessage.slice(0, 1000) } : {}),
  })
  if (error) {
    console.error('Failed to write email send log', {
      code: error.code,
      message: error.message,
      status: row.status,
    })
  }
}
