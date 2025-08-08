const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Application = require('../models/Application');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

// submit application with resume file
router.post('/:jobId', upload.single('resume'), async (req, res) => {
  try {
    const resumeUrl = req.file ? `/uploads/${req.file.filename}` : req.body.resumeUrl || '';
    const application = new Application({
      jobId: req.params.jobId,
      name: req.body.name,
      email: req.body.email,
      resumeUrl
    });
    await application.save();
    res.json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
