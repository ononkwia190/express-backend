const express = require("express");

const app = express();
const PORT = 5173;

app.use(express.json());

// GET Request
app.get("/", (req, res) => {
  res.status(200).json({
    message: "GET request successful"
  });
});

// POST Request
app.post("/create", (req, res) => {
  res.status(201).json({
    message: "POST request successful",
    data: req.body
  });
});

// PUT Request
app.put("/update", (req, res) => {
  res.status(200).json({
    message: "PUT request successful",
    data: req.body
  });
});

// DELETE Request
app.delete("/delete", (req, res) => {
  res.status(200).json({
    message: "DELETE request successful"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});