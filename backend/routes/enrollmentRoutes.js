const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const { getEnrollments, enrollStudent, getStudentEnrollments, deleteEnrollment } = require("../controllers/enrollmentController");
const admin = require("../middlewares/adminMiddleware");
const router = express.Router();


router.post("/", verifyToken, admin ,enrollStudent);
router.get("/",verifyToken,admin, getStudentEnrollments);
router.delete("/", verifyToken, admin, deleteEnrollment);

module.exports = router;
