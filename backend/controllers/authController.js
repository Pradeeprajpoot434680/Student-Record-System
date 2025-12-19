const db = require("../db/index.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

function generateToken(user) {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
    );
}

const facultyRegister = async (req, res) => {
    try {
        const { Name, Designation, Email, Password } = req.body;
        console.log(req.body);

        // 1. Check if email exists
        const [existing] = await db.query(
            "SELECT * FROM FACULTY WHERE Email=?",
            [Email]
        );

        if (existing.length > 0) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        // 2. Hash password
        const hashedPassword = await bcrypt.hash(Password, 10);

        // 3. Insert faculty
        await db.query(
            `INSERT INTO FACULTY (Name, Designation, Email, Password)
             VALUES (?, ?, ?, ?)`,
            [Name, Designation, Email, hashedPassword]
        );

        res.json({ message: "Faculty registered successfully!" });

    } catch (err) {
        console.error("Error in facultyRegister:", err);
        res.status(500).json({ message: "Internal Server Error", error: err });
    }
};


const adminRegister = async (req, res) => {
    try {
        const { Name, Email, Password } = req.body;

        if (!Name || !Email || !Password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // 1️⃣ Check admin exists
        const [adminRows] = await db.query(
            "SELECT * FROM ADMIN WHERE Email=?",
            [Email]
        );

        if (adminRows.length > 0) {
            return res.status(400).json({ message: "Admin already exists" });
        }

        // 2️⃣ Check faculty exists
        const [facultyRows] = await db.query(
            "SELECT * FROM FACULTY WHERE Email=?",
            [Email]
        );

        let Fac_ID;

        // 3️⃣ If faculty not exist → create new faculty (role admin)
        if (facultyRows.length === 0) {
            const hashed1 = await bcrypt.hash(Password, 10);

            const [facultyInsert] = await db.query(
                "INSERT INTO FACULTY (Name, Designation, Email, Password) VALUES (?, 'Admin', ?, ?)",
                [Name, Email, hashed1]
            );

            Fac_ID = facultyInsert.insertId;
        } else {
            Fac_ID = facultyRows[0].Fac_ID;
        }

        // 4️⃣ Insert into admin table
        const hashed2 = await bcrypt.hash(Password, 10);

        await db.query(
            "INSERT INTO ADMIN (Fac_ID, Name, Email, Password) VALUES (?, ?, ?, ?)",
            [Fac_ID, Name, Email, hashed2]
        );

        return res.json({ message: "Admin registered successfully!" });

    } catch (err) {
        console.error("Admin Register Error:", err);
        res.status(500).json({ message: "Internal server error" });
    }
};



const facultyLogin = async (req, res) => {
    try {
        const { Email, Password } = req.body;

        if (!Email || !Password)
            return res.status(400).json({ message: "Email and Password required" });

        const [users] = await db.query(
            "SELECT Fac_ID AS id, Email, Password, Name FROM FACULTY WHERE Email=?",
            [Email]
        );
        console.log(users);
        

        if (users.length === 0)
            return res.status(404).json({ message: "Faculty not found" });

        const user = users[0];

        const isMatch = await bcrypt.compare(Password, user.Password);

        if (!isMatch)
            return res.status(400).json({ message: "Invalid Password" });

        const token = generateToken({
            id: user.id,
            email: user.Email,
            role: "FACULTY"
        });

        return res.json({
            message: "Faculty logged in successfully",
            token,
            user
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal Server Error", err });
    }
};





const adminLogin = async (req, res) => {
    try {
        const { Email, Password } = req.body;

        if (!Email || !Password) {
            return res.status(400).json({ message: "Email and Password required" });
        }

        const [rows] = await db.query(
            "SELECT Admin_ID AS id, Email, Password, Name FROM ADMIN WHERE Email=?",
            [Email]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Admin not found" });
        }

        const user = rows[0];

        const isMatch = await bcrypt.compare(Password, user.Password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Password" });
        }

        const token = generateToken({
            id: user.id,
            email: user.Email,
            role: "ADMIN"
        });

        return res.json({
            message: "Admin logged in successfully",
            token,
            user
        });

    } catch (err) {
        console.error("Admin Login Error:", err);
        res.status(500).json({ message: "Internal server error" });
    }
};


module.exports = {
    facultyLogin,
    adminLogin,
    facultyRegister,
    adminRegister
};
