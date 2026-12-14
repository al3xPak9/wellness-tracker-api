const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    project: "Wellness Tracker API",
    status: "Server is running smoothly",
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
