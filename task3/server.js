const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const tasks = []
app.post("/schedule", (req, res) => {
  const { task, datetime, log } = req.body;
  if (!task || !datetime || !log) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const scheduledTime = new Date(datetime);
  const currentTime = new Date();

  if (isNaN(scheduledTime.getTime())) {
    return res.status(400).json({ error: "Invalid datetime format" });
  }

  const delay = scheduledTime - currentTime;
  if (delay <= 0) {
    return res.status(400).json({ error: "Datetime must be in the future" });
  }
  const newTask = { task, datetime: scheduledTime, log };
  tasks.push(newTask);
  res.json({ message: "Task scheduled successfully", task: newTask });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));