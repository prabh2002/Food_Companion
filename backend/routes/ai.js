const express = require("express");
const router = express.Router();
const axios = require("axios");

router.post("/generate", async (req, res) => {
  try {
    const r = await axios.post("http://localhost:8000/ai/generate", req.body);
    return res.json(r.data);
  } catch (err) {
    return res.status(500).json({ msg: "AI server error" });
  }
});

module.exports = router;
