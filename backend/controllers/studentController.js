const db = require('../db/index.js');


const getStudents = async (req, res) => {
    try {
        const [students] = await db.query("SELECT * FROM STUDENT");

        return res.status(200).json({
            count: students.length,
            data: students,
        });

    } catch (err) {
        console.error("DB Error (getStudents):", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};


const getStudentsById = async (req, res) => {
    try {
        const { id } = req.params;

        // 1. Check if student exists
        const [student] = await db.query(
            "SELECT * FROM STUDENT WHERE Std_ID = ?",
            [id]
        );

        console.log("Student find by id:",student);
        

        if (student.length === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        // 2. Fetch enrollments of this student
        const [enrollments] = await db.query(
            "SELECT Course_ID, Sem_ID, Grade_letter, Grade_value FROM ENROLLMENT WHERE Std_ID = ?",
            [id]
        );

        // 3. Send combined response
        return res.json({
            student: student[0],
            enrollments: enrollments
        });

    } catch (err) {
        console.error("Fetch Error:", err);
        return res.status(500).json({ message: "Database error" });
    }
};

const addStudent = async (req, res) => {
    const { Name, Gender, Age, Admission_Date, DOB, Email, Phone_no } = req.body;

    console.log("req body:", req.body);

    try {
        // Insert student into the database
        await db.query(
            `INSERT INTO STUDENT(Name, Gender, Age, Admission_Date, DOB, Email, Phone_no)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [Name, Gender, Age, Admission_Date, DOB, Email, Phone_no]
        );

        // If the insertion is successful, return a success response
        return res.status(201).json({ message: "Student added successfully!" });
    } catch (err) {
        console.error("DB Error (addStudent):", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};



const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        let { Name, Gender, Age, Admission_Date, DOB, Email, Phone_no } = req.body;

        // Convert ISO date → YYYY-MM-DD
        Admission_Date = formatDate(Admission_Date);
        DOB = formatDate(DOB);

        const [result] = await db.query(
            `UPDATE STUDENT 
            SET Name=?, Gender=?, Age=?, Admission_Date=?, DOB=?, Email=?, Phone_no=?
            WHERE Std_ID=?`,
            [Name, Gender, Age, Admission_Date, DOB, Email, Phone_no, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student updated successfully!" });

    } catch (err) {
        console.error("Update Error:", err);
        res.status(500).json({ message: "Database error" });
    }
};

const formatDate = (dateString) => {
    if (!dateString) return null;
    return dateString.split("T")[0];
};


const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;
        console.log("Reached delete student");

        // 1. Check if student exists
        const [student] = await db.query(
            "SELECT * FROM student WHERE Std_ID = ?",
            [id]
        );
        console.log("STUNDET FINED");

        if (student.length === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        // 2. Delete entries from enroll table
        await db.query(
            "DELETE FROM enroll WHERE Std_ID = ?",
            [id]
        );

        // 3. Delete student from student table
        const [result] = await db.query(
            "DELETE FROM student WHERE Std_ID = ?",
            [id]
        );

        return res.json({ message: "Student deleted successfully!" });

    } catch (err) {
        console.error("Delete Error:", err);
        return res.status(500).json({ message: "Database error" });
    }
};



module.exports = {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudentsById
};
