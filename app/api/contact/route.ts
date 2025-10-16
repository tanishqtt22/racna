import { NextRequest, NextResponse } from 'next/server'
import { saveSubmission, getSubmissions, sendNotificationEmail, type ContactSubmission } from '@/lib/database'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const { name, email, message, interest, phone, timestamp } = body
    
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create the submission object
    const submission: ContactSubmission = {
      id: Date.now().toString(),
      name,
      email,
      phone: phone || '',
      interest: interest || 'general',
      message,
      timestamp: timestamp || new Date().toISOString(),
      status: 'new'
    }

    // Save the submission
    const saved = await saveSubmission(submission)
    
    if (!saved) {
      return NextResponse.json(
        { error: 'Failed to save submission' },
        { status: 500 }
      )
    }

    // Log the submission for debugging (visible in Vercel function logs)
    console.log('New contact form submission:', {
      id: submission.id,
      name: submission.name,
      email: submission.email,
      timestamp: submission.timestamp
    })

    // Send email notification (optional)
    try {
      await sendNotificationEmail(submission)
    } catch (emailError) {
      console.error('Email notification failed:', emailError)
      // Don't fail the whole request if email fails
    }

    return NextResponse.json(
      { 
        message: 'Thank you! Your message has been sent successfully. We will contact you soon.',
        id: submission.id,
        success: true
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing contact form:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const adminKey = searchParams.get('key')
    
    // Simple admin key check (you should use a more secure method in production)
    if (adminKey !== 'admin123') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get submissions from database service
    const submissions = await getSubmissions()
    
    return NextResponse.json({ 
      submissions,
      total: submissions.length,
      note: 'Submissions are stored in memory and will reset on deployment. For production, consider using a persistent database.'
    })
  } catch (error) {
    console.error('Error retrieving submissions:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

