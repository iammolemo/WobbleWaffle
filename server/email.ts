import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return {apiKey: connectionSettings.settings.api_key, fromEmail: connectionSettings.settings.from_email};
}

export async function getUncachableResendClient() {
  const {apiKey, fromEmail} = await getCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail: fromEmail
  };
}

export async function sendContactInquiryEmail(inquiry: {
  name: string;
  email: string;
  phone?: string | null;
  message: string;
}) {
  try {
    // Check if connector environment is available
    if (!process.env.REPLIT_CONNECTORS_HOSTNAME) {
      console.log('Resend connector not configured - skipping email notification');
      console.log('IMPORTANT: To enable email notifications:');
      console.log('1. Go to resend.com and verify a domain or use onboarding@resend.dev');
      console.log('2. Update the Resend connector in Replit with the verified "from" email');
      return;
    }

    const { client, fromEmail } = await getUncachableResendClient();
    
    console.log('📧 Attempting to send emails...');
    console.log('From address:', fromEmail);
    
    // Send notification email to business owner
    console.log('Sending business notification to: wobblewaffles@outlook.com');
    const ownerEmailResult = await client.emails.send({
      from: fromEmail,
      to: 'wobblewaffles@outlook.com',
      subject: `New Contact Inquiry from ${inquiry.name}`,
      html: `
        <h2>New Contact Inquiry</h2>
        <p><strong>Name:</strong> ${inquiry.name}</p>
        <p><strong>Email:</strong> ${inquiry.email}</p>
        ${inquiry.phone ? `<p><strong>Phone:</strong> ${inquiry.phone}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${inquiry.message.replace(/\n/g, '<br>')}</p>
      `
    });
    console.log('✅ Business notification sent! ID:', ownerEmailResult.data?.id);
    
    // Send confirmation email to customer
    console.log('Sending customer confirmation to:', inquiry.email);
    try {
      const customerEmailResult = await client.emails.send({
        from: fromEmail,
        to: inquiry.email,
        subject: 'Thank you for contacting Wobble Waffle!',
        html: `
          <h2>Thank You for Your Inquiry!</h2>
          <p>Hi ${inquiry.name},</p>
          <p>Thank you for reaching out to Wobble Waffle! We've received your message and will get back to you within 24 hours.</p>
          <p><strong>Your inquiry details:</strong></p>
          <p>${inquiry.message}</p>
          <br>
          <p>Looking forward to making your event delicious!</p>
          <p><strong>The Wobble Waffle Team</strong></p>
          <p>📞 +27 73 368 1722</p>
          <p>📧 wobblewaffles@outlook.com</p>
        `
      });
      
      if (customerEmailResult.data?.id) {
        console.log('✅ Customer confirmation sent! ID:', customerEmailResult.data.id);
      } else {
        console.error('⚠️ Customer email failed - No ID returned');
        console.error('Response:', JSON.stringify(customerEmailResult));
        console.error('⚠️ IMPORTANT: onboarding@resend.dev can only send to verified addresses');
        console.error('Solution: Verify your domain in Resend or add customer emails to Resend audience');
      }
    } catch (customerEmailError: any) {
      console.error('❌ Failed to send customer confirmation email:');
      console.error('Error:', customerEmailError.message || customerEmailError);
      console.error('⚠️ This is likely because onboarding@resend.dev has restrictions');
      console.error('📌 Solution: Set up a verified domain in Resend (e.g., noreply@wobblewaffle.co.za)');
    }
    
    console.log('✅ Business notification email sent successfully!');
    console.log('⚠️ Note: Customer confirmation requires verified domain to work reliably');
  } catch (error) {
    console.error('Failed to send email notification:', error);
    console.error('Fix: Update Resend connector with a verified "from" email (cannot use Outlook addresses)');
    // Don't throw - allow the contact form to succeed even if email fails
  }
}
