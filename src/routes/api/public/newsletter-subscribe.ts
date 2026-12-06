import { createFileRoute } from '@tanstack/react-router'
import { createClient } from '@supabase/supabase-js'
import * as React from 'react'
import { render } from '@react-email/render'
import { EmailAPIError, sendLovableEmail } from '@lovable.dev/email-js'
import { z } from 'zod'
import { TEMPLATES } from '@/lib/email-templates/registry'
import { logEmailSend } from '@/lib/email-send-log'

const SITE_NAME = 'Vows & Vices'
const SENDER_DOMAIN = 'notify.vowsandvicesstudio.com'
const FROM_DOMAIN = 'vowsandvicesstudio.com'

const bodySchema = z.object({
  email: z.string().trim().email().max(255),
  source: z.string().max(64).optional(),
})

export const Route = createFileRoute('/api/public/newsletter-subscribe')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
        const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
        if (!supabaseUrl || !supabaseServiceKey) {
          return Response.json({ error: 'Server configuration error' }, { status: 500 })
        }

        let parsed
        try {
          parsed = bodySchema.parse(await request.json())
        } catch {
          return Response.json({ error: 'Invalid email' }, { status: 400 })
        }

        const supabase: any = createClient(supabaseUrl, supabaseServiceKey)
        const email = parsed.email.toLowerCase()
        const source = parsed.source ?? 'studio_page'

        // 1. Insert subscriber (ignore duplicates gracefully)
        const { error: insertError } = await supabase
          .from('newsletter_subscribers')
          .insert({ email, source })

        const isDuplicate = insertError?.code === '23505'
        if (insertError && !isDuplicate) {
          console.error('Failed to insert subscriber', { error: insertError })
          return Response.json({ error: 'Failed to subscribe' }, { status: 500 })
        }

        // Don't re-send welcome to existing subscribers
        if (isDuplicate) {
          return Response.json({ success: true, alreadySubscribed: true })
        }

        // 2. Render the welcome email and send it. Lovable blocks recipients
        // who unsubscribed, bounced or complained, and adds the unsubscribe footer.
        const template = TEMPLATES['newsletter-welcome']
        if (!template) {
          return Response.json({ success: true })
        }
        const apiKey = process.env['LOVABLE_API_KEY']
        if (!apiKey) {
          console.error('LOVABLE_API_KEY is not configured')
          await logEmailSend(supabase, {
            templateName: 'newsletter-welcome',
            recipientEmail: email,
            status: 'failed',
            errorMessage: 'LOVABLE_API_KEY is not configured',
          })
          // Subscription still succeeded
          return Response.json({ success: true, emailQueued: false })
        }

        const element = React.createElement(template.component, {})
        const html = await render(element)
        const text = await render(element, { plainText: true })
        const subject = typeof template.subject === 'function' ? template.subject({}) : template.subject

        try {
          await sendLovableEmail(
            {
              to: email,
              from: { name: SITE_NAME, address: `noreply@${FROM_DOMAIN}` },
              sender_domain: SENDER_DOMAIN,
              subject,
              html,
              text,
              purpose: 'transactional',
              label: 'newsletter-welcome',
              idempotency_key: `newsletter-welcome-${email}`,
            },
            { apiKey, sendUrl: process.env['LOVABLE_SEND_URL'] },
          )
        } catch (error) {
          if (error instanceof EmailAPIError && error.code === 'recipient_suppressed') {
            await logEmailSend(supabase, {
              templateName: 'newsletter-welcome',
              recipientEmail: email,
              status: 'suppressed',
            })
            return Response.json({ success: true, suppressed: true })
          }
          const message = error instanceof Error ? error.message : String(error)
          console.error('Failed to send welcome email', { message })
          await logEmailSend(supabase, {
            templateName: 'newsletter-welcome',
            recipientEmail: email,
            status: 'failed',
            errorMessage: message,
          })
          // Subscription still succeeded
          return Response.json({ success: true, emailQueued: false })
        }

        await logEmailSend(supabase, {
          templateName: 'newsletter-welcome',
          recipientEmail: email,
          status: 'sent',
        })
        return Response.json({ success: true, emailQueued: true })
      },
    },
  },
})
