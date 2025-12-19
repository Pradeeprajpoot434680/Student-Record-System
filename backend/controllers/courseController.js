const db = require('../db/index.js');


const getCourses = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM COURSE");
        return res.json(rows);
    } catch (err) {
        console.error("Error fetching courses:", err);
        return res.status(500).json({ message: "Database error" });
    }
};




const addCourse = (req, res) => {
    const { Course_ID, Title, Credits, Course_Type } = req.body;

    db.query(
        `INSERT INTO COURSE(Course_ID, Title, Credits, Course_Type)
         VALUES (?, ?, ?, ?)`,
        [Course_ID, Title, Credits, Course_Type],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({ message: "Course added successfully!" });
        }
    );
};

module.exports = {
    getCourses,
    addCourse
};
