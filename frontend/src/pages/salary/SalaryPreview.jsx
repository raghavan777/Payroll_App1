import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function SalaryPreview() {
  const { id } = useParams(); // employeeId or profileId
  const [loading, setLoading] = useState(true);
  const [salaryData, setSalaryData] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPreview = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/salary-structure/calculate/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setSalaryData(res.data);
      } catch (err) {
        toast.error(
          err.response?.data?.message || "Failed to fetch salary preview"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPreview();
  }, [id, token]);

  if (loading) return <p className="p-6">Loading salary preview...</p>;
  if (!salaryData) return <p className="p-6">No salary data found.</p>;

  // Safe destructuring with fallback
  const grossSalary = salaryData.grossSalary ?? 0;
  const netSalary = salaryData.netSalary ?? 0;

  const deductions = salaryData.deductions || {};
  const pf = deductions.pf ?? 0;
  const esi = deductions.esi ?? 0;
  const tax = deductions.tax ?? 0;
  const totalDeductions = deductions.totalDeductions ?? 0;

  return (
    <div className="p-8 bg-gray-100 min-h-screen flex justify-center">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-lg">
        <h2 className="text-2xl font-semibold mb-4">
          Salary Preview — Profile {id}
        </h2>

        {/* Earnings Block */}
        <div className="mb-3 pb-3 border-b">
          <h3 className="font-semibold mb-2">Earnings</h3>
          <p>
            <b>Gross Salary:</b> ₹{grossSalary.toFixed(2)}
          </p>
        </div>

        {/* Deductions Block */}
        <div className="mb-3 pb-3 border-b">
          <h3 className="font-semibold mb-2">Deductions</h3>
          <p>
            <b>PF:</b> ₹{pf.toFixed(2)}
          </p>
          <p>
            <b>ESI:</b> ₹{esi.toFixed(2)}
          </p>
          <p>
            <b>Tax:</b> ₹{tax.toFixed(2)}
          </p>
          <p>
            <b>Total Deductions:</b> ₹{totalDeductions.toFixed(2)}
          </p>
        </div>

        {/* Net Salary */}
        <div className="mb-4">
          <h3 className="font-semibold mb-1">Net Salary</h3>
          <p className="text-green-600 font-medium text-lg">
            ₹{netSalary.toFixed(2)}
          </p>
        </div>

        {/* Action */}
        <div className="flex gap-3">
          <Link
            to={`/payroll-profile/${id}`}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Back to Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
