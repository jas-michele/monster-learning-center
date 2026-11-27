import { Router } from "express";
import multer from "multer";
import { transcribeAudio } from "../services/transcriptionService.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

router.post("/", upload.single("audio"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Audio file is required.",
      });
    }

    const transcript = await transcribeAudio(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype
    );

    return res.json({
      transcript,
    });
  } catch (error) {
    console.error("Transcription error:", error);

    return res.status(500).json({
      message: "Unable to transcribe audio.",
    });
  }
});

export default router;