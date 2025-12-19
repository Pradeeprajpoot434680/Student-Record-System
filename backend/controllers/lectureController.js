const db = require("../db/index.js");


const addLecture = (req, res) => {
    const { Course_ID, Sem_ID, Lecture_Date, Lecture_Time, Topic } = req.body;

    db.query(
        `INSERT INTO LECTURE(Course_ID, Sem_ID, Lecture_Date, Lecture_Time, Topic)
         VALUES (?, ?, ?, ?, ?)`,
        [Course_ID, Sem_ID, Lecture_Date, Lecture_Time, Topic],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({ message: "Lecture added!" });
        }
    );
};


 const getLectures = async (req, res) => {
    console.log("Req come to lectures");
    
  try {
    const [rows] = await db.execute("SELECT * FROM LECTURE");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching lectures" });
  }
};

module.exports = {
    addLecture,
    getLectures
};
