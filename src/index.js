const express = require("express");
const cors = require("cors");
const { PORT } = require("./config/constants");

const bfhlRoute = require("./routes/bfhl.route");
const healthRoute = require("./routes/health.route");

const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("API is running");
});

app.use("/", bfhlRoute);
app.use("/", healthRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
