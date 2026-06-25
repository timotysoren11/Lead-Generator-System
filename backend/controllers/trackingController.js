const Lead = require("../models/Lead");

// Track Email Open
const trackEmailOpen = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    if (!lead.emailOpened) {
      lead.emailOpened = true;
      await lead.save();
    }

    return res.status(200).json({
      success: true,
      message: "Email open tracked",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Track Link Click
const trackLinkClick = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    if (!lead.linkClicked) {
      lead.linkClicked = true;
      await lead.save();
    }

    // Redirect user after tracking
    return res.redirect("https://www.google.com");

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  trackEmailOpen,
  trackLinkClick,
};