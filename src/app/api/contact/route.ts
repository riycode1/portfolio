import { NextRequest, NextResponse } from 'next/server';
import { sendContactEmail } from '@/lib/email';
import { sanitizeContactForm } from '@/lib/sanitize';

interface ContactFormData {
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
}

export async function POST(request: NextRequest) {
    try {
        const data: ContactFormData = await request.json();

        // Validate required fields
        const { firstName, lastName, email, subject, message } = data;

        if (!firstName || !lastName || !email || !subject || !message) {
            return NextResponse.json(
                { error: 'All fields are required' },
                { status: 400 }
            );
        }

        // Validate email format (before sanitization)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Please enter a valid email address' },
                { status: 400 }
            );
        }

        // Validate message length (before sanitization)
        if (message.trim().length < 10) {
            return NextResponse.json(
                { error: 'Message must be at least 10 characters long' },
                { status: 400 }
            );
        }

        // Comprehensive sanitization
        const sanitizedData = sanitizeContactForm({
            firstName,
            lastName,
            email,
            subject,
            message
        });

        // Additional validation after sanitization
        if (!sanitizedData.firstName || !sanitizedData.lastName ||
            !sanitizedData.email || !sanitizedData.subject ||
            !sanitizedData.message) {
            return NextResponse.json(
                { error: 'Invalid input detected. Please check your submission.' },
                { status: 400 }
            );
        }

        // Final email format validation on sanitized email
        if (!emailRegex.test(sanitizedData.email)) {
            return NextResponse.json(
                { error: 'Email address contains invalid characters' },
                { status: 400 }
            );
        }

        // Send email with sanitized data
        const emailData = {
            to: [process.env.CONTACT_EMAIL1 as string, process.env.CONTACT_EMAIL2 as string],
            subject: sanitizedData.subject,
            name: `${sanitizedData.firstName} ${sanitizedData.lastName}`,
            email: sanitizedData.email,
            message: sanitizedData.message
        };

        const emailSent = await sendContactEmail(emailData);

        if (!emailSent) {
            return NextResponse.json(
                { error: 'Failed to send email. Please try again later.' },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: 'Thank you for your message! Riya will get back to you soon.'
            },
            { status: 200 }
        );

    } catch (error) {
        return NextResponse.json(
            { error: 'Something went wrong. Please try again later.' },
            { status: 500 }
        );
    }
}

// Handle preflight requests for CORS
export async function OPTIONS() {
    return new NextResponse(null, {
        status: 200,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
        },
    });
} 