import multer from "multer";
import path from "node:path";

const uploadResume = multer({
    storage: multer.memoryStorage(),
    limits: {fileSize: 5 * 1024 * 1024, files: 1},
    fileFilter: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        if([".pdf", ".docx"].includes(extension)) return cb(null, true);

        const error = new Error("Only PDF and DOCX files are allowed.");
        error.status = 415;
        cb(error);
    },
})

export default uploadResume.single("resume");