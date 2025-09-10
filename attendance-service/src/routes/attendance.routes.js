const express = require("express");
const { authenticate, isAdmin } = require("../middleware/auth.middleware");
const {
  checkIn,
  checkOut,
  myAttendance,
  allAttendance
} = require("../controllers/attendance.controller");

const router = express.Router();

router.post("/checkin", authenticate, checkIn);
router.post("/checkout", authenticate, checkOut);
router.get("/me", authenticate, myAttendance);
router.get("/all", authenticate, isAdmin, allAttendance);

module.exports = router;
