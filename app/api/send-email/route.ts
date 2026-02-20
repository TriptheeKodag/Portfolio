import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Create mailto link with the message details
    // This will be used as a fallback
    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    // Check for Web3Forms access key (FREE - 250 emails/month!)
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
      // No email service configured, return mailto fallback
      return NextResponse.json(
        {
          success: false,
          error: 'Email service not configured',
          fallback: true,
          mailtoLink: `mailto:tripthee.k.dev@gmail.com?subject=${encodeURIComponent(
            subject
          )}&body=${encodeURIComponent(body)}`,
        },
        { status: 200 }
      );
    }

    // Send email via Web3Forms (100% FREE!)
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: name,
        email: email,
        message: message,
        subject: subject,
      }),
    });

    const data = await response.json();

    if (data.success) {
      // Web3Forms returns success: true on successful send
      return NextResponse.json(
        { success: true, message: 'Email sent successfully!' },
        { status: 200 }
      );
    } else {
      // If Web3Forms fails, provide mailto fallback
      return NextResponse.json(
        {
          success: false,
          error: data.message || 'Email service unavailable',
          fallback: true,
          mailtoLink: `mailto:tripthee.k.dev@gmail.com?subject=${encodeURIComponent(
            subject
          )}&body=${encodeURIComponent(body)}`,
        },
        { status: 200 }
      );
    }
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
