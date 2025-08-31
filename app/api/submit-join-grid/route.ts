import { NextRequest, NextResponse } from 'next/server'
import { GoogleSpreadsheet } from 'google-spreadsheet'
import { JWT } from 'google-auth-library'

interface SubmissionData {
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
  console.log('API route called')
  
  try {
    const data: SubmissionData = await request.json()
    console.log('Received data:', data)

    // Google Sheets configuration
    const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID
    const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
    const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n')

    if (!SPREADSHEET_ID || !GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY) {
      throw new Error('Missing Google Sheets configuration')
    }

    console.log('Connecting to Google Sheets...')

    // Create JWT auth
    const serviceAccountAuth = new JWT({
      email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: GOOGLE_PRIVATE_KEY,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    })

    // Initialize the sheet
    const doc = new GoogleSpreadsheet(SPREADSHEET_ID, serviceAccountAuth)
    await doc.loadInfo()
    
    console.log('Connected to Google Sheet:', doc.title)
    
    // Get the first sheet (or you can specify by title)
    const sheet = doc.sheetsByIndex[0]
    
    // Add the row data
    const rowData = {
      timestamp: new Date().toISOString(),
      descriptions: data.descriptions,
      fullName: data.fullName,
      organizationName: data.organizationName,
      roleDesignation: data.roleDesignation,
      contactNumber: data.contactNumber,
      emailAddress: data.emailAddress,
      projectDescription: data.projectDescription,
      websiteLinkedIn: data.websiteLinkedIn,
    }

    console.log('Adding row to sheet:', rowData)
    
    await sheet.addRow(rowData)
    
    console.log('Successfully added data to Google Sheets')

    return NextResponse.json({ success: true, message: 'Submission successful' })
  } catch (error) {
    console.error('Error submitting to Google Sheets:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to submit form', error: String(error) },
      { status: 500 }
    )
  }
}
