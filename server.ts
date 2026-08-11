import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/database';
import {
  analyzeResumeWithGemini,
  analyzeJDMatchWithGemini,
  generateLearningRoadmapWithGemini,
  evaluateMockInterviewAnswer,
  getCareerAssistantChatResponse
} from './src/services/gemini';
import fs from 'fs';

const JWT_SECRET = process.env.JWT_SECRET || 'careerpilot_super_secret_jwt_key_2026';
const PORT = 3000;

async function startServer() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '10mb' }));

  // JWT Verification Middleware
  const authenticateToken = (req: any, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      // Default to demo student 'usr-alex' if no token passed
      req.user = { id: 'usr-alex', email: 'alex@college.edu', role: 'student' };
      return next();
    }

    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      req.user = { id: 'usr-alex', email: 'alex@college.edu', role: 'student' };
      next();
    }
  };

  // ----------------------------------------------------
  // REST API ROUTES
  // ----------------------------------------------------

  // 1. Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', appName: 'CareerPilot AI', timestamp: new Date().toISOString() });
  });

  // 2. Auth: Register
  app.post('/api/auth/register', (req, res) => {
    const { name, email, role } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and Email are required' });
    }

    let user = db.getUserByEmail(email);
    if (!user) {
      user = db.createUser(name, email, role || 'student');
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user });
  });

  // 3. Auth: Login
  app.post('/api/auth/login', (req, res) => {
    const { email, role } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    let user = db.getUserByEmail(email);
    if (!user) {
      // Auto-register for smooth UX
      user = db.createUser(email.split('@')[0], email, role || 'student');
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user });
  });

  // 4. Auth: Get Current User
  app.get('/api/auth/me', authenticateToken, (req: any, res) => {
    const user = db.getUserByEmail(req.user.email) || {
      id: req.user.id,
      name: 'Alex Rivers',
      email: 'alex@college.edu',
      role: 'student',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2c17rTCFqvdUlw5VJb65Nx_pKKCz7VLgBZReY4RjiUn8hn7KYQ92pNuY_7klz0ae4922p1Jx8DXLki3k-Xd25bmLSGamNAdXz43XygJMT05nb1wsa3Xzr3QNRlU2p-EgPuGzQBounERXOmWjC7VhQ1yX8COd1t-VzLZ6ykEnqhLo_IG5sIV0NtFVIGhKND_Dj4XjVK5t1dbLqstet-RHSf-jLmDFU3y1pf7Ympyf_h5uQeHyfuHA'
    };
    res.json({ user });
  });

  // 5. Profile: Get Profile
  app.get('/api/profile', authenticateToken, (req: any, res) => {
    const profile = db.getProfile(req.user.id);
    res.json({ profile });
  });

  // 6. Profile: Update Profile
  app.put('/api/profile', authenticateToken, (req: any, res) => {
    const updated = db.updateProfile(req.user.id, req.body);
    res.json({ profile: updated });
  });

  // 7. AI: Analyze Resume
  app.post('/api/ai/analyze-resume', authenticateToken, async (req: any, res) => {
    const { resumeText, targetRole } = req.body;
    const profile = db.getProfile(req.user.id);
    const analysis = await analyzeResumeWithGemini(
      resumeText || 'Student resume with B.Tech Computer Science degree, React, TypeScript and Node.js projects.',
      targetRole || profile.preferredRole
    );

    // Save ATS score back to profile
    db.updateProfile(req.user.id, { atsScore: analysis.atsScore });

    res.json({ analysis });
  });

  // 8. AI: Analyze Job Description Match
  app.post('/api/ai/analyze-jd', authenticateToken, async (req: any, res) => {
    const { jobTitle, companyName, jobDescription } = req.body;
    const profile = db.getProfile(req.user.id);
    const matchAnalysis = await analyzeJDMatchWithGemini(
      profile,
      jobTitle || 'Software Engineer',
      companyName || 'Acme Tech Corp',
      jobDescription || 'Looking for a skilled frontend developer proficient in React, TypeScript, and state management.'
    );

    res.json({ matchAnalysis });
  });

  // 9. AI: Generate Learning Roadmap
  app.post('/api/ai/generate-roadmap', authenticateToken, async (req: any, res) => {
    const { targetRole, missingSkills } = req.body;
    const profile = db.getProfile(req.user.id);
    const roadmap = await generateLearningRoadmapWithGemini(
      targetRole || profile.preferredRole,
      profile.technicalSkills,
      missingSkills || ['GraphQL', 'Docker', 'System Design']
    );

    res.json({ roadmap });
  });

  // 10. AI: Evaluate Mock Interview Answer
  app.post('/api/ai/mock-interview/answer', authenticateToken, async (req: any, res) => {
    const { targetRole, question, userAnswer } = req.body;
    const evaluation = await evaluateMockInterviewAnswer(
      targetRole || 'Software Engineer',
      question || 'Explain how you optimize frontend render performance.',
      userAnswer || 'I use React.memo, Zustand selectors, and Chrome DevTools Profiler to catch re-renders.'
    );

    res.json({ evaluation });
  });

  // 11. AI: Career Assistant Chatbot
  app.post('/api/ai/chat', authenticateToken, async (req: any, res) => {
    const { message } = req.body;
    const profile = db.getProfile(req.user.id);
    const reply = await getCareerAssistantChatResponse(message || 'What should I learn next?', profile);

    res.json({ reply });
  });

  // 12. DSA Tracker: Get Progress
  app.get('/api/dsa-progress', authenticateToken, (req: any, res) => {
    const dsa = db.getDSAProgress(req.user.id);
    res.json({ dsa });
  });

  // 13. DSA Tracker: Update Progress
  app.put('/api/dsa-progress', authenticateToken, (req: any, res) => {
    const updated = db.updateDSAProgress(req.user.id, req.body);
    res.json({ dsa: updated });
  });

  // 14. Jobs: Get Recommendations
  app.get('/api/jobs/recommended', authenticateToken, (req: any, res) => {
    const jobs = db.getJobRecommendations();
    res.json({ jobs });
  });

  // 15. Admin: Get Analytics
  app.get('/api/admin/analytics', authenticateToken, (req: any, res) => {
    const analytics = db.getAdminAnalytics();
    res.json({ analytics });
  });

  // 16. Database: Export MySQL Schema Script
  app.get('/api/schema.sql', (req, res) => {
    try {
      const sqlPath = path.join(process.cwd(), 'src', 'db', 'schema.sql');
      const sqlContent = fs.readFileSync(sqlPath, 'utf8');
      res.setHeader('Content-Type', 'text/plain');
      res.send(sqlContent);
    } catch (err) {
      res.status(500).json({ error: 'Could not load SQL schema file' });
    }
  });

  // ----------------------------------------------------
  // VITE DEV MIDDLEWARE OR PRODUCTION STATIC SERVING
  // ----------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CareerPilot AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
