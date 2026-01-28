const express = require("express");
const router = express.Router();
const controller = require("../controllers/payrollProfileController");
const { protect, authorizeHR } = require("../middleware/authMiddleware");

// Create profile
router.post("/", protect, authorizeHR, controller.createPayrollProfile);

// Get all profiles
router.get("/", protect, authorizeHR, controller.getAllPayrollProfiles);

// Get one profile
router.get("/:id", protect, authorizeHR, controller.getPayrollProfile);

// Update profile
router.put("/:id", protect, authorizeHR, controller.updatePayrollProfile);

// Delete profile
router.delete("/:id", protect, authorizeHR, controller.deletePayrollProfile);

router.put("/:id/assign-template", protect, authorizeHR, controller.assignSalaryTemplate);

module.exports = router;
