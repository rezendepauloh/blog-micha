import { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body ?? {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const recipient = process.env.CONTACT_EMAIL_TO || smtpUser;

  if (!smtpUser || !smtpPass || !recipient) {
    return res
      .status(500)
      .json({ error: 'Email service is not configured on the server.' });
  }

  const transporter = nodemailer.createTransport({
    port: smtpPort,
    host: smtpHost,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    secure: smtpPort === 465,
  });

  const mailData = {
    from: email,
    to: recipient,
    subject: `Message From ${name}`,
    text: `${message} | Sent from: ${email}`,
    html: `<div>${message}</div><p>Sent from: ${email}</p>`,
  };

  try {
    await transporter.sendMail(mailData);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Failed to send contact email:', err);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}
