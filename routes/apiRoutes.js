const express = require("express");
const multer = require("multer");

const router = express.Router();

// Storage Configuration
const storage = multer.diskStorage({

    destination: (req, file, cb) => {

    if (req.path === "/upload/profile") {
        cb(null, "uploads/profiles");
    } else if (req.path === "/upload/posts") {
        cb(null, "uploads/posts");
    }

},

    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }

});

// Upload Configuration
const upload = multer({

    storage,

    limits: {
        fileSize: 1024 * 1024 // 1 MB
    },

    fileFilter: (req, file, cb) => {

        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only Images Allowed"));
        }

    }

});

// Existing Route
router.get("/profile", (req, res) => {

    res.json({
        message: "Welcome to SnapLoop Profile"
    });

});

// Upload Route
router.post("/upload/profile", upload.single("profile"), (req, res) => {

    res.json({
        message: "Uploaded Successfully",
        file: req.file.filename
    });

});

router.post("/upload/posts", upload.array("posts", 5), (req, res) => {

    res.json({
        message: "Files Uploaded Successfully",
        totalFiles: req.files.length,
        files: req.files.map(file => file.filename)
    });

});

module.exports = router;