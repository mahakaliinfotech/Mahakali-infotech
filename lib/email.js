import nodemailer from 'nodemailer';
import { BUSINESS } from '@/lib/constants';

const isConfigured = Boolean(process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD);

let transporter = null;
function getTransporter() {
  if (!isConfigured) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD,
      },
    });
  }
  return transporter;
}

/**
 * Emails a new enquiry to both business inboxes. Logs and no-ops (does not
 * throw) if EMAIL_USER / EMAIL_APP_PASSWORD are not configured, so saving
 * the enquiry to the DB never fails because email isn't set up yet.
 */
export async function sendEnquiryNotification(enquiry) {
  const t = getTransporter();
  if (!t) {
    console.warn('[email] EMAIL_USER/EMAIL_APP_PASSWORD not set — skipping enquiry email.');
    return { sent: false };
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto;">
      <h2 style="color:#2f6feb;">New enquiry — ${BUSINESS.name}</h2>
      <table style="width:100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding:8px 0; color:#667085;">Name</td><td style="padding:8px 0;">${enquiry.name}</td></tr>
        <tr><td style="padding:8px 0; color:#667085;">Phone</td><td style="padding:8px 0;">${enquiry.phone}</td></tr>
        <tr><td style="padding:8px 0; color:#667085;">Email</td><td style="padding:8px 0;">${enquiry.email || '-'}</td></tr>
        <tr><td style="padding:8px 0; color:#667085;">Product interest</td><td style="padding:8px 0;">${enquiry.productInterest || '-'}</td></tr>
        <tr><td style="padding:8px 0; color:#667085; vertical-align:top;">Message</td><td style="padding:8px 0;">${enquiry.message}</td></tr>
      </table>
      <p style="color:#98a2b3; font-size:12px; margin-top:24px;">Sent automatically from the ${BUSINESS.name} website contact form.</p>
    </div>
  `;

  try {
    await t.sendMail({
      from: `"${BUSINESS.name} Website" <${process.env.EMAIL_USER}>`,
      to: BUSINESS.emails.join(', '),
      subject: `New enquiry from ${enquiry.name} — ${BUSINESS.name}`,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error('[email] Failed to send enquiry notification:', err.message);
    return { sent: false, error: err.message };
  }
}
