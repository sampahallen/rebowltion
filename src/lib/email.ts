import emailjs from '@emailjs/browser'

export type EmailSubmissionStatus = 'idle' | 'sending' | 'sent' | 'error'

type EmailPayload = Record<string, string | number | boolean>

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export async function sendEmailSubmission(
  formType: string,
  payload: EmailPayload,
) {
  const templateParams = {
    form_type: formType,
    submitted_at: new Date().toISOString(),
    ...payload,
  }

  if (!serviceId || !templateId || !publicKey) {
    console.info('EmailJS is not configured yet.', templateParams)
    return
  }

  await emailjs.send(serviceId, templateId, templateParams, { publicKey })
}
