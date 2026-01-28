const PayrollProfile = require("../models/PayrollProfile");
const StatutoryConfig = require("../models/StatutoryConfig");
const TaxSlab = require("../models/TaxSlab");
const Payroll = require("../models/Payroll");

exports.calculatePayroll = async (req, res) => {
  try {
    const { employeeId, country, state } = req.body;

    // 1. Get salary profile
    const profile = await PayrollProfile.findOne({ employeeId });
    if (!profile) return res.status(404).json({ message: "Payroll profile not found" });

    const { basic, hra, allowances } = profile.salaryStructure;
    const gross = basic + hra + allowances;

    // 2. Get statutory config
    const statutory = await StatutoryConfig.findOne({ country, state });

    const pf = statutory ? (basic * statutory.pfPercentage) / 100 : 0;
    const esi = statutory ? (gross * statutory.esiPercentage) / 100 : 0;
    const pt = statutory ? statutory.professionalTax : 0;

    // 3. Find correct tax slab
    const slab = await TaxSlab.findOne({
      country,
      state,
      minIncome: { $lte: gross },
      maxIncome: { $gte: gross },
    });

    const tax = slab ? (gross * slab.taxPercentage) / 100 : 0;

    const netSalary = gross - (pf + esi + pt + tax);

    const payroll = await Payroll.create({
      employeeId,
      grossSalary: gross,
      basic,
      hra,
      allowances,
      tax,
      pf,
      esi,
      professionalTax: pt,
      netSalary,
    });

    return res.status(201).json({
      message: "Payroll calculated successfully",
      payroll,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};
