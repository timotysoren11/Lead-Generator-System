const express = require("express");
const router = express.Router();

const {
  trackEmailOpen,
  trackLinkClick,
} = require("../controllers/trackingController");

router.post("/open/:id", trackEmailOpen);

router.get("/click/:id", trackLinkClick);

module.exports = router;