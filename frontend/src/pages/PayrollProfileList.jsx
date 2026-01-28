import { useEffect, useState } from "react";
import { getPayrollProfiles, deletePayrollProfile } from "../services/payrollApi";
import { useNavigate } from "react-router-dom";

export default function PayrollProfileList() {
  const [profiles, setProfiles] = useState([]);
  const navigate = useNavigate();

  const loadProfiles = async () => {
    try {
      const res = await getPayrollProfiles();
      setProfiles(res.data);
    } catch (err) {
      console.error("Failed to load profiles:", err);
    }
  };

  useEffect(() => {
    loadProfiles();
  }, []);

  const handleDelete = async (employeeId) => {
    if (!window.confirm("Delete this payroll profile?")) return;

    try {
      await deletePayrollProfile(employeeId);
      loadProfiles();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-lg p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Payroll Profiles</h2>

          <button
            onClick={() => navigate("/payroll-profile/create")}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            + Add Payroll Profile
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 rounded-md">
            <thead>
              <tr className="bg-gray-100 text-left border-b">
                <th className="p-3 border">Employee ID</th>
                <th className="p-3 border">Basic</th>
                <th className="p-3 border">HRA</th>
                <th className="p-3 border">Allowances</th>
                <th className="p-3 border">Tax Regime</th>
                <th className="p-3 border">Bank</th>
                <th className="p-3 border w-32">Actions</th>
              </tr>
            </thead>

            <tbody>
              {profiles.length > 0 ? (
                profiles.map((p) => (
                  <tr key={p.employeeId} className="border-b hover:bg-gray-50">
                    <td className="p-3 border">{p.employeeId}</td>
                    <td className="p-3 border">{p.salaryStructure?.basic}</td>
                    <td className="p-3 border">{p.salaryStructure?.hra}</td>
                    <td className="p-3 border">{p.salaryStructure?.allowances}</td>
                    <td className="p-3 border">{p.taxRegime}</td>
                    <td className="p-3 border">{p.bankDetails?.bankName || "-"}</td>

                    <td className="p-3 border flex gap-2">
                      <button
                        className="text-blue-600 hover:underline"
                        onClick={() => navigate(`/payroll-profile/${p.employeeId}`)}
                      >
                        View
                      </button>

                      <button
                        className="text-green-600 hover:underline"
                        onClick={() => navigate(`/payroll-profile/edit/${p.employeeId}`)}
                      >
                        Edit
                      </button>

                      <button
                        className="text-red-600 hover:underline"
                        onClick={() => handleDelete(p.employeeId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center p-5 text-gray-500"
                  >
                    No payroll profiles found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
