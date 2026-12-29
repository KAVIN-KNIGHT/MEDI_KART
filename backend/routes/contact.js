import express from 'express';
import nodemailer from 'nodemailer';

const router = express.Router();
router.post('/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body || {};
  if ([name, email, subject, message].some(value => typeof value !== 'string' || !value.trim()) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !['general', 'order', 'product', 'feedback', 'other'].includes(subject) || message.length > 5000) {
    return res.status(400).json({ message: 'Enter a valid name, email, subject and message' });
  }
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.CONTACT_TO) {
    return res.status(503).json({ message: 'Contact form is temporarily unavailable' });
  }
  try {
    const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: process.env.SMTP_PORT === '465', auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
    await transporter.sendMail({ from: process.env.SMTP_USER, to: process.env.CONTACT_TO, replyTo: email, subject: `MediKart contact: ${subject}`, text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || ''}\n\n${message}` });
    res.json({ message: 'Message sent' });
  } catch (error) {
    console.error(error);
    res.status(502).json({ message: 'Could not send message' });
  }
});
export default router;
