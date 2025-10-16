// Simple database service for contact form submissions
// This uses a JSON file approach that works with Vercel Edge Runtime

export interface ContactSubmission {
  id: string
  name: string
  email: string
  phone: string
  interest: string
  message: string
  timestamp: string
  status: 'new' | 'read' | 'replied'
}

// In-memory storage (resets on deployment)
let submissions: ContactSubmission[] = []

export const saveSubmission = async (submission: ContactSubmission): Promise<boolean> => {
  try {
    submissions.push(submission)
    
    // For production, you can send to external services like:
    // - Airtable API
    // - Google Sheets API
    // - SendGrid Email
    // - Webhook to your preferred service
    
    // Example: Send to webhook (uncomment if you have a webhook URL)
    // await sendToWebhook(submission)
    
    return true
  } catch (error) {
    console.error('Error saving submission:', error)
    return false
  }
}

export const getSubmissions = async (): Promise<ContactSubmission[]> => {
  return submissions
}

export const getSubmissionCount = async (): Promise<number> => {
  return submissions.length
}

// Optional: Send to external webhook service
const sendToWebhook = async (submission: ContactSubmission) => {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL
  
  if (!webhookUrl) return
  
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(submission),
    })
  } catch (error) {
    console.error('Error sending to webhook:', error)
  }
}

// Optional: Send email notification using a service like SendGrid
export const sendNotificationEmail = async (submission: ContactSubmission) => {
  // Implement email notification here
  // You can use SendGrid, Resend, or any email service
  console.log('Email notification would be sent for submission:', submission.id)
}