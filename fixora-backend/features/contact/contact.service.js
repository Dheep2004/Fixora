const nodemailer = require('nodemailer');

// Create a reusable transporter using Gmail SMTP.
// Credentials come from environment variables (EMAIL_USER, EMAIL_PASS).
// For Gmail, generate an "App Password" from Google Account settings.
function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

// Send a contact form email to the configured recipient.
// Returns true on success, throws on failure.
async function sendContactEmail({ name, email, subject, message }) {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"Fixora Contact Form" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    replyTo: email,
    subject: `[Fixora Contact] ${subject || 'New message'}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0f172a;">New Contact Form Submission</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px; font-weight: bold; color: #64748b;">Name</td><td style="padding: 8px;">${name}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold; color: #64748b;">Email</td><td style="padding: 8px;"><a href="mailto:${email}">${email}</a></td></tr>
          <tr><td style="padding: 8px; font-weight: bold; color: #64748b;">Subject</td><td style="padding: 8px;">${subject || 'N/A'}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 16px; background: #f1f5f9; border-radius: 8px;">
          <p style="margin: 0; white-space: pre-wrap;">${message}</p>
        </div>
        <p style="margin-top: 16px; color: #94a3b8; font-size: 12px;">Sent from Fixora Contact Form</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
  return true;
}

module.exports = { sendContactEmail };
