import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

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
    const submission = {
      id: Date.now().toString(),
      name,
      email,
      phone: phone || '',
      interest: interest || 'general',
      message,
      timestamp: timestamp || new Date().toISOString(),
      status: 'new'
    }

    // Ensure the data directory exists
    const dataDir = path.join(process.cwd(), 'data')
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }

    // Read existing submissions
    const submissionsFile = path.join(dataDir, 'contact-submissions.json')
    let submissions = []
    
    if (fs.existsSync(submissionsFile)) {
      const data = fs.readFileSync(submissionsFile, 'utf8')
      submissions = JSON.parse(data)
    }

    // Add new submission
    submissions.push(submission)

    // Write back to file
    fs.writeFileSync(submissionsFile, JSON.stringify(submissions, null, 2))

    // Also create a CSV file for easy viewing
    const csvFile = path.join(dataDir, 'contact-submissions.csv')
    const csvHeader = 'ID,Name,Email,Phone,Interest,Message,Timestamp,Status\n'
    const csvRow = `${submission.id},"${submission.name}","${submission.email}","${submission.phone}","${submission.interest}","${submission.message.replace(/"/g, '""')}","${submission.timestamp}","${submission.status}"\n`
    
    if (!fs.existsSync(csvFile)) {
      fs.writeFileSync(csvFile, csvHeader + csvRow)
    } else {
      fs.appendFileSync(csvFile, csvRow)
    }

    return NextResponse.json(
      { message: 'Submission successful', id: submission.id },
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

    // Read submissions
    const dataDir = path.join(process.cwd(), 'data')
    const submissionsFile = path.join(dataDir, 'contact-submissions.json')
    
    if (!fs.existsSync(submissionsFile)) {
      return NextResponse.json({ submissions: [] })
    }

    const data = fs.readFileSync(submissionsFile, 'utf8')
    const submissions = JSON.parse(data)

    return NextResponse.json({ submissions })
  } catch (error) {
    console.error('Error retrieving submissions:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}