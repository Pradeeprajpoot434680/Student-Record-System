const db = require('../db/index.js');

const getFaculty = async (req, res) => {
    try {
        // Await the database query to fetch all faculty members
        const [faculty] = await db.query("SELECT * FROM FACULTY");

        // Return a structured response with count and data
        return res.status(200).json({
            count: faculty.length,
            data: faculty,
        });

    } catch (err) {
        // Log the error for debugging and send an appropriate response
        console.error("DB Error (getFaculty):", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};


const addFaculty = (req, res) => {
    const { Name, Designation, Email, Password } = req.body;

    db.query(
        `INSERT INTO FACULTY (Name, Designation, Email, Password)
         VALUES (?, ?, ?, ?)`,
        [Name, Designation, Email, Password],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({ message: "Faculty added successfully!" });
        }
    );
};

module.exports = {
    getFaculty,
    addFaculty
};
