const mongoose = require("mongoose");

const payrollProfileSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
    },
    salaryStructure: {
      basic: { type: Number, required: true },
      hra: { type: Number, required: true },
      allowances: { type: Number, default: 0 },
    },
    bankDetails: {
      bankName: { type: String, required: true },
      accountNumber: { type: String, required: true },
      ifsc: { type: String, required: true },
    },
    taxRegime: {
      type: String,
      enum: ["Old", "New"],
      required: true,
    },
    salaryTemplate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SalaryTemplate",
      default: null
    },
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true
    } 
  },
  { timestamps: true },
);

module.exports = mongoose.model("PayrollProfile", payrollProfileSchema);
