const express = require('express');
const router = express.Router();
const { signup, login , delete_user} = require('../controllers/authController');
const { authenticate, isAdmin } = require("../middlewares/auth");
const { changePassword } = require("../controllers/authController");
router.post('/signup', signup);
router.post('/login', login);
router.delete('/delete',  authenticate,isAdmin, delete_user )
router.post("/change-password", authenticate, changePassword);
module.exports = router;
