const db = require("../db/index.js");

const enrollStudent = async (req, res) => {
  const { Std_ID, Course_ID, Sem_ID } = req.body;

  try {
    // 1. Check if already enrolled
    const [check] = await db.query(
      `SELECT * FROM ENROLLMENT 
       WHERE Std_ID = ? AND Course_ID = ? AND Sem_ID = ?`,
      [Std_ID, Course_ID, Sem_ID]
    );

    if (check.length > 0) {
      return res.status(400).json({
        message: "Student is already enrolled in this course!",
      });
    }

    // 2. Insert new enrollment
    await db.query(
      `INSERT INTO ENROLLMENT(Std_ID, Course_ID, Sem_ID)
       VALUES (?, ?, ?)`,
      [Std_ID, Course_ID, Sem_ID]
    );

    res.json({ message: "Student enrolled successfully!" });
  } catch (err) {
    console.error("Enroll error:", err);
    res.status(500).json({ message: "Database error" });
  }
};


const getStudentEnrollments = async (req, res) => {
  try {
    const query = `
      SELECT 
        S.Std_ID,
        S.Name,
        S.Email,
        E.Std_ID AS Enrolled_Std_ID,
        E.Course_ID,
        E.Sem_ID,
        C.Title,
        C.Credits,
        C.Course_Type
      FROM STUDENT S
      LEFT JOIN ENROLLMENT E 
        ON S.Std_ID = E.Std_ID
      LEFT JOIN COURSE C 
        ON E.Course_ID = C.Course_ID
      ORDER BY S.Std_ID;
    `;

    const [rows] = await db.query(query);

    // Group by student
    const grouped = {};

    rows.forEach((row) => {
      if (!grouped[row.Std_ID]) {
        grouped[row.Std_ID] = {
          Std_ID: row.Std_ID,
          Name: row.Name,
          Email: row.Email,
          enrollments: []
        };
      }

      if (row.Enrolled_Std_ID) {
        grouped[row.Std_ID].enrollments.push({
          Std_ID: row.Enrolled_Std_ID,
          Course_ID: row.Course_ID,
          Title: row.Title,
          Credits: row.Credits,
          Course_Type: row.Course_Type,
          Sem_ID: row.Sem_ID
        });
      }
    });

    res.json(Object.values(grouped));

  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
};




const deleteEnrollment = async (req, res) => {
  try {
    const { Std_ID, Course_ID, Sem_ID } = req.body;

    if (!Std_ID || !Course_ID || !Sem_ID) {
      return res.status(400).json({ message: "Missing identifiers" });
    }

    const [result] = await db.query(
      `DELETE FROM ENROLLMENT 
       WHERE Std_ID = ? AND Course_ID = ? AND Sem_ID = ?`,
      [Std_ID, Course_ID, Sem_ID]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    res.json({ message: "Enrollment removed successfully!" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};




module.exports = {
    enrollStudent,
    getStudentEnrollments,
    deleteEnrollment
};
