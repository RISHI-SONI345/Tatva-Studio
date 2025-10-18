import { NextRequest, NextResponse } from 'next/server'

interface ContactFormData {
  name: string
  email: string
  message: string
}

// Basic validation function
function validateContactForm(data: Partial<ContactFormData>): string[] {
  const errors: string[] = []

  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    errors.push('Name is required')
  }

  if (!data.email || typeof data.email !== 'string' || data.email.trim().length === 0) {
    errors.push('Email is required')
  } else {
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      errors.push('Please provide a valid email address')
    }
  }

  if (!data.message || typeof data.message !== 'string' || data.message.trim().length === 0) {
    errors.push('Message is required')
  } else if (data.message.trim().length < 10) {
    errors.push('Message must be at least 10 characters long')
  }

  return errors
}

export async function POST(request: NextRequest) {
  try {
    const body: Partial<ContactFormData> = await request.json()

    // Validate the form data
    const errors = validateContactForm(body)
    if (errors.length > 0) {
      return NextResponse.json(
        { 
          ok: false, 
          errors 
        },
        { status: 400 }
      )
    }

    // For now, just log the contact form data
    // In production, you would:
    // 1. Send email via Resend/SendGrid
    // 2. Store in database
    // 3. Send notification to team
    console.log('Contact form submission:', {
      name: body.name?.trim(),
      email: body.email?.trim(),
      message: body.message?.trim(),
      timestamp: new Date().toISOString(),
      userAgent: request.headers.get('user-agent'),
      ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
    })

    // TODO: Implement actual email sending
    // Example with Resend:
    // await resend.emails.send({
    //   from: 'contact@tattva.studio',
    //   to: ['hello@tattva.studio'],
    //   subject: `New contact form submission from ${body.name}`,
    //   html: `
    //     <h2>New Contact Form Submission</h2>
    //     <p><strong>Name:</strong> ${body.name}</p>
    //     <p><strong>Email:</strong> ${body.email}</p>
    //     <p><strong>Message:</strong></p>
    //     <p>${body.message}</p>
    //   `,
    // })

    return NextResponse.json({ 
      ok: true,
      message: 'Thank you for your message! We\'ll get back to you soon.'
    })

  } catch (error) {
    console.error('Contact form error:', error)
    
    return NextResponse.json(
      { 
        ok: false, 
        error: 'Something went wrong. Please try again later.' 
      },
      { status: 500 }
    )
  }
}

// Handle other HTTP methods
export async function GET() {
  return NextResponse.json(
    { 
      ok: false, 
      error: 'Method not allowed' 
    },
    { status: 405 }
  )
}
