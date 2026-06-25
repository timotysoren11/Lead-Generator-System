const Lead = require("../models/Lead");
const sendLeadEmail = require("../services/emailService");

// CREATE
const createLead = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      company,
      requirement,
    } = req.body;

    if (!fullName || !email || !phone || !requirement) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const lead = await Lead.create({
      fullName,
      email,
      phone,
      company,
      requirement,
    });

    try {
      await sendLeadEmail(lead);

      lead.emailSent = true;
      await lead.save();
    } catch (emailError) {
      console.log("Email Error:", emailError.message);
    }

    res.status(201).json({
      success: true,
      message: "Lead created successfully",
      data: lead,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// GET ALL
const getAllLeads = async (req, res) => {
  try {

    const leads = await Lead.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: leads.length,
      data: leads,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// GET ONE
const getLeadById = async (req, res) => {
  try {

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.json({
      success: true,
      data: lead,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// UPDATE
const updateLead = async (req, res) => {
  try {

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.json({
      success: true,
      message: "Lead updated successfully",
      data: lead,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// DELETE
const deleteLead = async (req, res) => {
  try {

    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.json({
      success: true,
      message: "Lead deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
};