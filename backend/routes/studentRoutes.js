const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const { getStudents, addStudent, updateStudent, deleteStudent, getStudentsById } = require("../controllers/studentController");
const admin = require("../middlewares/adminMiddleware");
const router = express.Router();

router.get('/',verifyToken,admin, getStudents)
router.get('/:id', getStudentsById)
router.post('/',verifyToken, admin, addStudent)
router.put('/:id',verifyToken, admin, updateStudent)
router.delete('/:id',verifyToken,admin,deleteStudent)

module.exports=router;