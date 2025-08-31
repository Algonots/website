import { NextRequest, NextResponse } from 'next/server'

interface SubmissionData {
  timestamp: string
  descriptions: string
  fullName: string
  organizationName: string
  roleDesignation: string
  contactNumber: string
  emailAddress: string
  projectDescription: string
  websiteLinkedIn: string
}

export async function POST(request: NextRequest) {
  try {
    const data: SubmissionData = await request.json()

    const GOOGLE_FORM_URL =
      'https://docs.google.com/forms/d/e/REMOVED/formResponse'

    const formData = new FormData()
    // no timestamp field in Google Form (handled by Google), so skipping
    formData.append('entry.505019923', data.descriptions)
    formData.append('entry.933740456', data.fullName)
    formData.append('entry.1385462400', data.organizationName)
    formData.append('entry.1008657416', data.roleDesignation)
    formData.append('entry.1886072946', data.contactNumber)
    formData.append('entry.1684161656', data.emailAddress)
    formData.append('entry.776121949', data.projectDescription)
    formData.append('entry.774039044', data.websiteLinkedIn)

    await fetch(GOOGLE_FORM_URL, {
      method: 'POST',
      body: formData,
      mode: 'no-cors', // suppresses CORS errors
    })

    return NextResponse.json({ success: true, message: 'Submission successful' })
  } catch (error) {
    console.error('Error submitting to Google Form:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to submit form' },
      { status: 500 }
    )
  }
}
