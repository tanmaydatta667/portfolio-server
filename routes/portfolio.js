import express from 'express';
import multer from 'multer';
import path from 'path';
import { Portfolio } from '../models/Portfolio.js';

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `cv-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDFs are allowed'), false);
    }
  }
});

// Upload CV
router.post('/upload-cv', upload.single('cv'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.json({ url });
});

// GET portfolio data
router.get('/', async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ id: 'portfolio-main' });
    
    // If portfolio doesn't exist, create with defaults
    if (!portfolio) {
      portfolio = await Portfolio.create({
        id: 'portfolio-main',
        person: {
          name: 'Tanmay Datta',
          title: 'Agricultural Economist',
          institution: 'Sher-e-Bangla Agricultural University',
          location: 'Dhaka-1207, Bangladesh',
          email: 'tanmaydatta67@gmail.com',
          phone: '(+880) 1758279651',
          about: '',
          interests: [],
          links: [],
          image: ''
        },
        publications: [],
        underReview: [],
        workingPapers: [],
        research: [],
        conferences: [],
        experience: [],
        leadership: [],
        skills: [],
        competencies: [],
        trainings: [],
        workshops: [],
        education: [],
        tests: []
      });
    }
    
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE portfolio data
router.put('/', async (req, res) => {
  try {
    const portfolio = await Portfolio.findOneAndUpdate(
      { id: 'portfolio-main' },
      req.body,
      { new: true, upsert: true }
    );
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH specific field
router.patch('/:field', async (req, res) => {
  try {
    const { field } = req.params;
    const updateData = { [field]: req.body[field] };
    
    const portfolio = await Portfolio.findOneAndUpdate(
      { id: 'portfolio-main' },
      updateData,
      { new: true }
    );
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
