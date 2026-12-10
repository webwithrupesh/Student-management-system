const express = require('express');


const {createUser,getAllUser, getUserById, update, deleteUser}  = require('../controllers/user');

const router = express.Router();

router.post("/create", createUser )
router.get("/alluser", getAllUser )
router.get("/getUserbyId/:id", getUserById );
router.put("/update/:id", update );

router.delete("/delete/:id",deleteUser)

// 6b1562d19e4e1c93b0d561ae

module.exports=router;