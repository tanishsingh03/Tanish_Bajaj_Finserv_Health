const { fibonacci, isPrime, gcd, lcm } = require("../utils/math.utils");
const { getAIResponse } = require("../services/ai.service");
const { EMAIL } = require("../config/constants");

async function handleBFHL(req, res) {
  try {
    const body = req.body;
    const keys = Object.keys(body);

    // Exactly one key required
    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL,
        error: "Exactly one key is required"
      });
    }

    const key = keys[0];
    let data;

    // Fibonacci
    if (key === "fibonacci") {
      const n = body.fibonacci;
      if (!Number.isInteger(n) || n < 0) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL,
          error: "Invalid fibonacci input"
        });
      }
      data = fibonacci(n);
    }

    // Prime
    else if (key === "prime") {
      const arr = body.prime;
      if (!Array.isArray(arr)) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL,
          error: "Prime input must be an array"
        });
      }
      data = arr.filter(num => Number.isInteger(num) && isPrime(num));
    }

    // LCM
    else if (key === "lcm") {
      const arr = body.lcm;
      if (!Array.isArray(arr) || arr.length === 0) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL,
          error: "LCM input must be non-empty array"
        });
      }
      data = arr.reduce((res, num) => lcm(res, num));
    }

    // HCF
    else if (key === "hcf") {
      const arr = body.hcf;
      if (!Array.isArray(arr) || arr.length === 0) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL,
          error: "HCF input must be non-empty array"
        });
      }
      data = arr.reduce((res, num) => gcd(res, num));
    }

    // AI
    else if (key === "AI") {
      if (typeof body.AI !== "string") {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL,
          error: "AI input must be a string"
        });
      }
      data = await getAIResponse(body.AI);
    }

    // Invalid key
    else {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL,
        error: "Invalid key"
      });
    }

    return res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data
    });

  } catch (err) {
    return res.status(500).json({
      is_success: false,
      official_email: EMAIL,
      error: "Internal Server Error"
    });
  }
}

module.exports = { handleBFHL };
