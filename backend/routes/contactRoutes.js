import { Router } from 'express';

const router = Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const recentSubmissions = [];

/**
 * POST /api/contact
 * Validates recruiter/visitor inquiries and records them cleanly.
 */
router.post('/', (req, res) => {
  const name = String(req.body?.name ?? '').trim();
  const email = String(req.body?.email ?? '').trim();
  const message = String(req.body?.message ?? '').trim();

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({
      success: false,
      error: 'Please enter a valid name (2-100 characters).',
    });
  }

  if (!EMAIL_REGEX.test(email) || email.length > 150) {
    return res.status(400).json({
      success: false,
      error: 'Please enter a valid email address.',
    });
  }

  if (message.length < 5 || message.length > 2000) {
    return res.status(400).json({
      success: false,
      error: 'Please enter a message between 5 and 2000 characters.',
    });
  }

  const entry = {
    id: Date.now().toString(36),
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
  };

  recentSubmissions.unshift(entry);
  if (recentSubmissions.length > 100) {
    recentSubmissions.pop();
  }

  console.log(`[Contact Inquiry] ${entry.receivedAt} | ${entry.name} <${entry.email}>`);

  return res.status(201).json({
    success: true,
    message: 'Message received! Thank you for reaching out.',
    id: entry.id,
    receivedAt: entry.receivedAt,
  });
});

export default router;
