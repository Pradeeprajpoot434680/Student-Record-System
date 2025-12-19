const express = require("express");
const { facultyLogin, adminLogin, facultyRegister, adminRegister } = require("../controllers/authController");
const verifyToken = require("../middlewares/authMiddleware");
const db = require("../db");
const router = express.Router();

router.post("/faculty/register", facultyRegister);
router.post("/admin/register", adminRegister);
router.post("/faculty/login", facultyLogin);
router.post("/admin/login", adminLogin);

router.get("/me", verifyToken, (req, res) => {
    return res.json({
        success: true,
        user: req.user,
    });
});


router.post('/checkRole', async (req, res) => {
    const { email } = req.body;
    console.log("Email is:", email);

    if (!email) {
        return res.status(400).json({
            success: false,
            message: 'Email is required'
        });
    }

    try {
        // Check ADMIN
        const checkInAdmin = "SELECT * FROM ADMIN WHERE email = ?";
        const [adminRows] = await db.execute(checkInAdmin, [email]);
        console.log("AdminRes:", adminRows);

        if (adminRows.length > 0) {
            return res.json({
                role: "Admin",
                success: true
            });
        }

        // Check FACULTY
        const checkInFaculty = "SELECT * FROM FACULTY WHERE email = ?";
        const [facultyRows] = await db.execute(checkInFaculty, [email]);
        console.log("FacultyRes:", facultyRows);

        if (facultyRows.length > 0) {
            return res.json({
                role: "Faculty",
                success: true
            });
        }

        return res.json({
            success: false,
            message: "No role found for this email"
        });

    } catch (error) {
        console.error('Error occurred:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
});




module.exports = router;
