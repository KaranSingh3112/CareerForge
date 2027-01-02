import path from "node:path";

const signatures = {
    ".pdf": Buffer.from("%PDF-"),
    ".docx": Buffer.from([0x50, 0x4b, 0x03, 0x04]),
};

export function uploadResumeFile(req, res){
    if(!req.file){
        return res.status(400).json({ message: "Choose a resume file."});
    }
    const {originalname, size, buffer} = req.file;
    const signature = signatures[path.extname(originalname).toLowerCase()];
    if(!buffer.subarray(0, signature.length).equals(signature)){
        return res.status(415).json({message: "The file content doesn't match its type."});
    }
    res.json({file: {name: originalname, size}});
}