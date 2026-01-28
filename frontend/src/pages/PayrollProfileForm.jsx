import { useState } from "react";
import { createPayrollProfile } from "../services/payrollApi";

const PayrollProfileForm = () => {
  const [form, setForm] = useState({
    employeeId: "",
    basic: "",
    hra: "",
    allowances: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    taxRegime: "Old",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createPayrollProfile({
        employeeId: form.employeeId,
        salaryStructure: {
          basic: Number(form.basic),
          hra: Number(form.hra),
          allowances: Number(form.allowances),
        },
        bankDetails: {
          bankName: form.bankName,
          accountNumber: form.accountNumber,
          ifsc: form.ifsc,
        },
        taxRegime: form.taxRegime,
      });

      alert("Payroll Profile Saved Successfully");
    } catch (err) {
      alert("Failed to save payroll profile");
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Employee Payroll Profile
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
          {/* Employee ID */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Employee ID
            </label>
            <input
              name="employeeId"
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-200"
              required
            />
          </div>

          {/* Tax Regime */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Tax Regime
            </label>
            <select
              name="taxRegime"
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            >
              <option value="Old">Old</option>
              <option value="New">New</option>
            </select>
          </div>

          {/* Salary Fields */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Basic Salary
            </label>
            <input
              name="basic"
              type="number"
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              HRA
            </label>
            <input
              name="hra"
              type="number"
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Allowances
            </label>
            <input
              name="allowances"
              type="number"
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Bank Details */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Bank Name
            </label>
            <input
              name="bankName"
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Account Number
            </label>
            <input
              name="accountNumber"
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              IFSC Code
            </label>
            <input
              name="ifsc"
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Submit Button */}
          <div className="col-span-2 flex justify-end mt-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Save Payroll Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PayrollProfileForm;
