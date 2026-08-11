const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const {
    addApplication,
    getApplications,
    getApplication,
    editApplication,
    removeApplication
} = require("../controllers/applicationController");

const router = express.Router();

router.post("/", authMiddleware, addApplication);
router.get("/", authMiddleware, getApplications);
router.get("/:id", authMiddleware, getApplication);
router.put("/:id", authMiddleware, editApplication);
router.delete("/:id", authMiddleware, removeApplication);

module.exports = router;