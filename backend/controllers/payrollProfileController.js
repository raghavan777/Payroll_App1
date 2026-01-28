const PayrollProfile = require("../models/PayrollProfile");

// CREATE Payroll Profile
exports.createPayrollProfile = async (req, res) => {
  try {
    const { employeeId, salaryStructure, bankDetails, taxRegime } = req.body;
    const organizationId = req.user.organizationId; // 🔹 Multi-tenant key

    if (!employeeId) {
      return res.status(400).json({ message: "Employee ID is required" });
    }

    // 🔍 Check if exists inside SAME organization
    const existing = await PayrollProfile.findOne({ employeeId, organizationId });
    if (existing) {
      return res.status(400).json({ message: "Payroll profile already exists for this organization" });
    }

    const profile = await PayrollProfile.create({
      employeeId,
      salaryStructure,
      bankDetails,
      taxRegime,
      organizationId // 🔹 Store org
    });

    return res.status(201).json(profile);

  } catch (error) {
    console.error("CREATE ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};

// GET Single Payroll Profile (By Employee ID)
exports.getPayrollProfile = async (req, res) => {
  try {
    const organizationId = req.user.organizationId;

    const profile = await PayrollProfile.findOne({
      employeeId: req.params.id,
      organizationId
    });

    if (!profile) {
      return res.status(404).json({ message: "Payroll profile not found" });
    }

    return res.json(profile);

  } catch (error) {
    console.error("GET ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};

// GET All Payroll Profiles (For Admin View)
exports.getAllPayrollProfiles = async (req, res) => {
  try {
    const organizationId = req.user.organizationId;
    const profiles = await PayrollProfile.find({ organizationId });
    return res.json(profiles);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE Payroll Profile
exports.updatePayrollProfile = async (req, res) => {
  try {
    const organizationId = req.user.organizationId;

    const updated = await PayrollProfile.findOneAndUpdate(
      { employeeId: req.params.id, organizationId },
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Payroll profile not found" });
    }

    return res.json(updated);

  } catch (error) {
    console.error("UPDATE ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};

// DELETE Payroll Profile
exports.deletePayrollProfile = async (req, res) => {
  try {
    const organizationId = req.user.organizationId;

    const deleted = await PayrollProfile.findOneAndDelete({
      employeeId: req.params.id,
      organizationId
    });

    if (!deleted) {
      return res.status(404).json({ message: "Payroll profile not found" });
    }

    return res.json({ message: "Payroll profile deleted" });

  } catch (error) {
    console.error("DELETE ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};

// ASSIGN Salary Template
exports.assignSalaryTemplate = async (req, res) => {
  try {
    const organizationId = req.user.organizationId;
    const { templateId } = req.body;

    const updatedProfile = await PayrollProfile.findOneAndUpdate(
      { employeeId: req.params.id, organizationId },
      { salaryTemplate: templateId },
      { new: true }
    ).populate("salaryTemplate");

    if (!updatedProfile) {
      return res.status(404).json({ message: "Payroll profile not found" });
    }

    return res.json({ message: "Salary template assigned", profile: updatedProfile });

  } catch (error) {
    console.error("ASSIGN TEMPLATE ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};
