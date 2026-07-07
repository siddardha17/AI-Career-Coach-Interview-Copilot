import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { atsService } from './service.js';
import { protect } from '../../middleware/auth.js';
import { ApiError } from '../../middleware/errorHandler.js';

const router: Router = Router();

// Configure multer to store file in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (_req, file, cb) => {
    // Only accept PDF for now
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new ApiError(400, 'Only PDF files are supported currently.') as any, false);
    }
  },
});

export const analyzeResume = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.file) {
      throw new ApiError(400, 'No resume file uploaded.');
    }

    const result = await atsService.analyzeResume(req.file.buffer);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// Route: POST /api/ats/analyze
// Protected route, requires authentication
router.post('/analyze', protect, upload.single('resume'), analyzeResume);

export default router;
