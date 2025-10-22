// routes/branchRoutes.js (updated)
const express = require('express');
const router = express.Router();

const upload = require('../middlewar/multer'); // Updated import (no S3)
const {
  createBranch,
  getAllBranches,
  getBranchById,
  deleteBranch,
  setFeaturedBranches,
  getFeaturedBranches,
  updateBranch
} = require('../controller/branchController');

// Create a branch
router.post('/branch', upload.single('branchImage'), createBranch);

// Get all branches
router.get('/branches', getAllBranches);

// Update branch (added upload for optional image update)
router.put('/branch/:id', upload.single('branchImage'), updateBranch);

// Get featured branches — place this BEFORE /branch/:id route
router.get('/branch/featured', getFeaturedBranches);

// Get a single branch by ID — place this AFTER /branch/featured
router.get('/branch/:id', getBranchById);

// Delete a branch
router.delete('/branch/:id', deleteBranch);

// Set featured branches
router.post('/branch/set-featured', setFeaturedBranches);

module.exports = router;