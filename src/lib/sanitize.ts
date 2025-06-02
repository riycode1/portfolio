// Input sanitization utilities

/**
 * Escapes HTML characters to prevent XSS attacks
 */
export function escapeHtml(text: string): string {
    const map: { [key: string]: string } = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
        '/': '&#x2F;',
        '`': '&#x60;',
        '=': '&#x3D;'
    };

    return text.replace(/[&<>"'`=/]/g, (s) => map[s]);
}

/**
 * Strips HTML tags from text
 */
export function stripHtml(text: string): string {
    return text.replace(/<[^>]*>/g, '');
}

/**
 * Sanitizes text input by removing/escaping dangerous characters
 */
export function sanitizeText(text: string, maxLength = 1000): string {
    if (!text || typeof text !== 'string') return '';

    // Trim whitespace
    let sanitized = text.trim();

    // Limit length
    sanitized = sanitized.substring(0, maxLength);

    // Strip HTML tags
    sanitized = stripHtml(sanitized);

    // Remove null bytes using simpler approach
    sanitized = sanitized.replace(/\0/g, '');

    // Remove potential script injections
    sanitized = sanitized.replace(/javascript:/gi, '');
    sanitized = sanitized.replace(/vbscript:/gi, '');
    sanitized = sanitized.replace(/data:/gi, '');

    return sanitized;
}

/**
 * Sanitizes email address
 */
export function sanitizeEmail(email: string): string {
    if (!email || typeof email !== 'string') return '';

    // Basic cleanup
    let sanitized = email.trim().toLowerCase();

    // Remove dangerous characters but keep valid email chars
    sanitized = sanitized.replace(/[^a-z0-9@._+-]/g, '');

    // Limit length
    sanitized = sanitized.substring(0, 254); // RFC 5321 limit

    return sanitized;
}

/**
 * Sanitizes name fields (first name, last name)
 */
export function sanitizeName(name: string): string {
    if (!name || typeof name !== 'string') return '';

    let sanitized = name.trim();

    // Limit length
    sanitized = sanitized.substring(0, 50);

    // Remove HTML
    sanitized = stripHtml(sanitized);

    // Allow only letters, spaces, hyphens, and apostrophes
    sanitized = sanitized.replace(/[^a-zA-Z\s\-']/g, '');

    // Remove multiple spaces
    sanitized = sanitized.replace(/\s+/g, ' ');

    return sanitized;
}

/**
 * Sanitizes subject line
 */
export function sanitizeSubject(subject: string): string {
    if (!subject || typeof subject !== 'string') return '';

    let sanitized = subject.trim();

    // Limit length
    sanitized = sanitized.substring(0, 200);

    // Strip HTML
    sanitized = stripHtml(sanitized);

    // Remove line breaks (subjects should be single line)
    sanitized = sanitized.replace(/[\r\n]/g, ' ');

    // Remove null bytes
    sanitized = sanitized.replace(/\0/g, '');

    return sanitized;
}

/**
 * Sanitizes message content for email
 */
export function sanitizeMessage(message: string): string {
    if (!message || typeof message !== 'string') return '';

    let sanitized = message.trim();

    // Limit length
    sanitized = sanitized.substring(0, 5000);

    // Strip HTML but preserve line breaks
    sanitized = stripHtml(sanitized);

    // Remove null bytes
    sanitized = sanitized.replace(/\0/g, '');

    // Normalize line endings
    sanitized = sanitized.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

    // Limit consecutive line breaks
    sanitized = sanitized.replace(/\n{4,}/g, '\n\n\n');

    return sanitized;
}

/**
 * Comprehensive sanitization for contact form data
 */
export function sanitizeContactForm(data: {
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
}) {
    return {
        firstName: sanitizeName(data.firstName),
        lastName: sanitizeName(data.lastName),
        email: sanitizeEmail(data.email),
        subject: sanitizeSubject(data.subject),
        message: sanitizeMessage(data.message)
    };
}

/**
 * Creates safe HTML content for emails
 */
export function createSafeEmailHtml(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
}): string {
    // Escape all user content for HTML context
    const safeName = escapeHtml(data.name);
    const safeEmail = escapeHtml(data.email);
    const safeSubject = escapeHtml(data.subject);
    const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br>');

    return `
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
          .value { margin-top: 5px; padding: 10px; background: white; border-radius: 4px; border-left: 4px solid #667eea; word-wrap: break-word; }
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
              <div class="value">${safeName}</div>
            </div>
            <div class="field">
              <div class="label">Email:</div>
              <div class="value">${safeEmail}</div>
            </div>
            <div class="field">
              <div class="label">Subject:</div>
              <div class="value">${safeSubject}</div>
            </div>
            <div class="field">
              <div class="label">Message:</div>
              <div class="value">${safeMessage}</div>
            </div>
            <div class="field">
              <div class="label">Submitted:</div>
              <div class="value">${new Date().toLocaleString()}</div>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
} 