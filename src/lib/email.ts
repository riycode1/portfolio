// Email service configuration for different providers
// Uncomment and configure the service you want to use
import { Resend } from 'resend';
import { createSafeEmailHtml } from './sanitize';

interface EmailData {
  to: string | string[];
  subject: string;
  name: string;
  email: string;
  message: string;
}

export async function sendContactEmail(data: EmailData): Promise<boolean> {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Generate safe HTML content
    const safeHtmlContent = createSafeEmailHtml({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message
    });

    await resend.emails.send({
      from: data.email,
      to: data.to,
      subject: `Portfolio Contact: ${data.subject}`,
      html: safeHtmlContent
    });

    return true;
  } catch (error) {
    console.error('Email sending failed:', error);

    return false;
  }
}

// Email templates
export const emailTemplates = {
  contactForm: (data: EmailData) => ({
    subject: `Portfolio Contact: ${data.subject}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>New Contact Form Submission</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #555; }
            .value { margin-top: 5px; padding: 10px; background: white; border-radius: 4px; border-left: 4px solid #667eea; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Contact Form Submission</h1>
              <p>From Riya Mishra's Portfolio Website</p>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">Name:</div>
                <div class="value">${data.name}</div>
              </div>
              <div class="field">
                <div class="label">Email:</div>
                <div class="value">${data.email}</div>
              </div>
              <div class="field">
                <div class="label">Subject:</div>
                <div class="value">${data.subject}</div>
              </div>
              <div class="field">
                <div class="label">Message:</div>
                <div class="value">${data.message.replace(/\n/g, '<br>')}</div>
              </div>
              <div class="field">
                <div class="label">Submitted:</div>
                <div class="value">${new Date().toLocaleString()}</div>
              </div>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `
      New Contact Form Submission
      
      Name: ${data.name}
      Email: ${data.email}
      Subject: ${data.subject}
      
      Message:
      ${data.message}
      
      Submitted: ${new Date().toLocaleString()}
    `
  })
}; 