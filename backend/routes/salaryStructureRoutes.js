const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");

const {
  createSalaryTemplate,
  getSalaryTemplates,
  assignTemplateToProfile,
  calculateSalaryByProfile,
  deleteSalaryTemplate,
} = require("../controllers/salaryStructureController");

/**
 * GET — All Salary Templates (Organization Based)
 */
router.get("/template", auth, getSalaryTemplates);

/**
 * POST — Create Salary Template (SUPER_ADMIN Only)
 */
router.post("/template", auth, role(["SUPER_ADMIN"]), createSalaryTemplate);

/**
 * POST — Assign Template to a Payroll Profile
 * (Admins or authorized roles can do this as required)
 */
router.post("/assign", auth, assignTemplateToProfile);

/**
 * DELETE — Delete a Template (SUPER_ADMIN Only)
 */
router.delete("/template/:id", auth, role(["SUPER_ADMIN"]), deleteSalaryTemplate);

/**
 * GET — Calculate Salary Preview for a Profile
 */
router.get("/calculate/:profileId", auth, calculateSalaryByProfile);

module.exports = router;
