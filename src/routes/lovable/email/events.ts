import { createEmailWebhookHandler } from '@lovable.dev/email-js'
import { createFileRoute } from '@tanstack/react-router'

type SuppressionReason = 'bounce' | 'complaint' | 'unsubscribe'

const SEND_LOG_STATUS: Record<SuppressionReason, 'bounced' | 'complained' | 'suppressed'> = {
  bounce: 'bounced',
  complaint: 'complained',
  unsubscribe: 'suppressed',
}

const SEND_LOG_MESSAGE: Record<SuppressionReason, string> = {
  bounce: 'Permanent bounce — email address is invalid or rejected',
  complaint: 'Spam complaint — recipient marked email as spam',
  unsubscribe: 'Recipient unsubscribed',
}

// Keeps the app's own record of blocked addresses and the send log up to date.
// These rows are a convenience view only; Lovable decides whether a send goes out.
// Throws on a failed write so the delivery is retried.
async function recordSuppression(
  eventId: string,
  recipient: string,
  messageId: string | undefined,
  reason: SuppressionReason
): Promise<void> {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server')
  const email = recipient.toLowerCase()

  const { error: suppressError } = await supabaseAdmin
    .from('suppressed_emails')
    .upsert({ email, reason, metadata: null }, { onConflict: 'email' })
  if (suppressError) {
    console.error('Failed to upsert suppressed email', {
      event_id: eventId,
      code: suppressError.code,
      message: suppressError.message,
    })
    throw new Error('Failed to write suppression')
  }

  const { error: logError } = await supabaseAdmin.from('email_send_log').insert({
    message_id: messageId ?? null,
    template_name: 'system',
    recipient_email: email,
    status: SEND_LOG_STATUS[reason],
    error_message: SEND_LOG_MESSAGE[reason],
    metadata: null,
  })
  if (logError) {
    console.error('Failed to insert email send log', {
      event_id: eventId,
      code: logError.code,
      message: logError.message,
    })
    throw new Error('Failed to write send log')
  }
}

export const Route = createFileRoute("/lovable/email/events")({
  server: {
    handlers: {
      POST: ({ request }) => {
        const apiKey = process.env['LOVABLE_API_KEY']
        if (!apiKey) {
          console.error('Missing required environment variables')
          return Response.json({ error: 'Server configuration error' }, { status: 500 })
        }
        const handler = createEmailWebhookHandler({
          apiKey,
          on: {
            'email.bounced': (event) =>
              recordSuppression(event.event_id, event.data.recipient, event.data.message_id, 'bounce'),
            'email.complaint': (event) =>
              recordSuppression(event.event_id, event.data.recipient, event.data.message_id, 'complaint'),
            'email.unsubscribed': (event) =>
              recordSuppression(event.event_id, event.data.recipient, event.data.message_id, 'unsubscribe'),
          },
        })
        return handler(request)
      },
    },
  },
})
