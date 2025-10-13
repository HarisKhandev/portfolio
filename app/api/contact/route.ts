import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json()

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ message: "Invalid email address" }, { status: 400 })
    }

    // EmailJS configuration - Replace with your actual EmailJS credentials
    const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID || "your_service_id"
    const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID || "your_template_id"
    const EMAILJS_PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY || "your_public_key"
    const EMAILJS_PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY || "your_private_key"

    // Prepare EmailJS payload
    const emailData = {
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      accessToken: EMAILJS_PRIVATE_KEY,
      template_params: {
        from_name: name,
        from_email: email,
        subject: subject,
        message: message,
        to_email: "your.email@example.com", // Replace with your email
        reply_to: email,
      },
    }

    // Send email via EmailJS
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailData),
    })

    if (response.ok) {
      return NextResponse.json({ message: "Email sent successfully" }, { status: 200 })
    } else {
      const errorText = await response.text()
      console.error("EmailJS Error:", errorText)
      return NextResponse.json({ message: "Failed to send email. Please try again later." }, { status: 500 })
    }
  } catch (error) {
    console.error("Contact API Error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
