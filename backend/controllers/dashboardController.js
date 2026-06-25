const Lead = require("../models/Lead");

const getDashboardStats = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();

    const emailsSent = await Lead.countDocuments({
      emailSent: true,
    });

    const emailsOpened = await Lead.countDocuments({
      emailOpened: true,
    });

    const linksClicked = await Lead.countDocuments({
      linkClicked: true,
    });

    const openRate =
      emailsSent === 0
        ? 0
        : ((emailsOpened / emailsSent) * 100).toFixed(2);

    const clickRate =
      emailsSent === 0
        ? 0
        : ((linksClicked / emailsSent) * 100).toFixed(2);

    res.status(200).json({
      success: true,
      data: {
        totalLeads,
        emailsSent,
        emailsOpened,
        linksClicked,
        openRate,
        clickRate,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  getDashboardStats,
};