# Email Setup Guide

This portfolio uses EmailJS for free email functionality. Follow these steps to set up email sending:

## 1. Create EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## 2. Add Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, Yahoo, etc.)
4. Follow the setup instructions for your provider
5. Note down your **Service ID**

## 3. Create Email Template

1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template structure:

\`\`\`
Subject: New Contact Form Message: {{subject}}

From: {{from_name}} ({{from_email}})
Subject: {{subject}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
Reply to: {{reply_to}}
\`\`\`

4. Save the template and note down your **Template ID**

## 4. Get API Keys

1. Go to "Account" > "API Keys"
2. Note down your **Public Key**
3. Create a **Private Key** if you don't have one

## 5. Configure Environment Variables

1. Copy `.env.example` to `.env.local`
2. Fill in your EmailJS credentials:

\`\`\`env
EMAILJS_SERVICE_ID=your_service_id_here
EMAILJS_TEMPLATE_ID=your_template_id_here
EMAILJS_PUBLIC_KEY=your_public_key_here
EMAILJS_PRIVATE_KEY=your_private_key_here
CONTACT_EMAIL=your.email@example.com
\`\`\`

## 6. Update Contact Email

In `app/api/contact/route.ts`, replace `your.email@example.com` with your actual email address.

## 7. Test the Contact Form

1. Start your development server
2. Go to the contact section
3. Fill out and submit the form
4. Check your email for the message

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- 2 email services
- 1 email template
- Basic support

This is perfect for a personal portfolio website!

## Troubleshooting

- **Emails not sending**: Check your environment variables and EmailJS dashboard
- **Template errors**: Ensure template variable names match exactly
- **Service issues**: Verify your email service is properly connected in EmailJS
- **Rate limits**: Free tier has monthly limits, consider upgrading if needed

## Alternative Free Solutions

If you prefer other solutions:
- **Formspree**: Simple form handling service
- **Netlify Forms**: If deploying on Netlify
- **Vercel Contact Forms**: Using Vercel's form handling
- **Web3Forms**: Another free form service
