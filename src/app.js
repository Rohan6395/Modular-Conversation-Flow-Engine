const express = require("express");
const app = express();

app.use(express.json());

const flowRoutes = require("./routes/flowRoutes");

app.use("/api/flow", flowRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});