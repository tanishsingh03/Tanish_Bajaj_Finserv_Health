const express = require("express");
const router = express.Router();
const { EMAIL } = require("../config/constants");

router.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});

module.exports = router;
