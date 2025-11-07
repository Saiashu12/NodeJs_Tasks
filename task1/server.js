const express = require("express");
const multer = require("multer");
const fs = require("fs");
const readline = require("readline");

const app = express();
const upload = multer({ dest: "uploads/" });
// POST /transform endpoint
app.post("/transform", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "Please upload a text file" });
  }
  const filePath = req.file.path;
  const result = [];
  // Read files
  const rl = readline.createInterface({
    input: fs.createReadStream(filePath),
    crlfDelay: Infinity,
  });

  for await (const line of rl) {
    const transformed = await new Promise((resolve) =>
      setTimeout(() => resolve(line.toUpperCase()), 10)
    );
    result.push(transformed);
  }
  // Delete uploaded file
  fs.unlinkSync(filePath);
  res.json({ transformed: result });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
