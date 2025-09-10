const express = require("express");
const attendanceRoutes = require("./routes/attendance.routes");

const app = express();
app.use(express.json());

app.use("/api/attendance", attendanceRoutes);

const PORT = process.env.PORT || 4003;
app.listen(PORT, () => {
  console.log(`Attendance Service running on port ${PORT}`);
});
