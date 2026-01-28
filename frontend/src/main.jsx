import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/tailwind.css";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Pages
import Login from "./pages/Login";
import RegisterOrg from "./pages/RegisterOrg";
import VerifyOrgPage from "./pages/VerifyOrgPage";

// Layout + Module-1 Pages
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import AddEmployee from "./pages/AddEmployee";
import Payroll from "./pages/Payroll";

// Module-2 Pages
import TaxSlab from "./pages/TaxSlab";
import StatutoryConfig from "./pages/StatutoryConfig";
import RunPayroll from "./pages/RunPayroll";

// Module-3 Pages
import PayrollProfileForm from "./pages/PayrollProfileForm";
import PayrollProfileList from "./pages/PayrollProfileList";
import PayrollProfileView from "./pages/PayrollProfileView";
import PayrollProfileEdit from "./pages/PayrollProfileEdit";

// Module-4 Pages
import SalaryTemplateList from "./pages/salary/SalaryTemplateList";
import SalaryTemplateForm from "./pages/salary/SalaryTemplateForm";
import SalaryPreview from "./pages/salary/SalaryPreview";
import AssignTemplate from "./pages/salary/AssignTemplate";
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <Toaster position="top-right" />

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register-org" element={<RegisterOrg />} />
        <Route path="/verify-org/:status" element={<VerifyOrgPage />} />

        {/* DEFAULT REDIRECT */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* PROTECTED ROUTES + LAYOUT */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >

          {/* MODULE-1 */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route
            path="/users"
            element={
              <ProtectedRoute permission="manage_users">
                <UserManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-employee"
            element={
              <ProtectedRoute permission="manage_users">
                <AddEmployee />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payroll"
            element={
              <ProtectedRoute permission="run_payroll">
                <Payroll />
              </ProtectedRoute>
            }
          />

          {/* MODULE-2 */}
          <Route
            path="/tax-slab"
            element={
              <ProtectedRoute permission="manage_statutory">
                <TaxSlab />
              </ProtectedRoute>
            }
          />
          <Route
            path="/statutory"
            element={
              <ProtectedRoute permission="manage_statutory">
                <StatutoryConfig />
              </ProtectedRoute>
            }
          />
          <Route
            path="/run-payroll"
            element={
              <ProtectedRoute permission="run_payroll">
                <RunPayroll />
              </ProtectedRoute>
            }
          />

          {/* MODULE-3 — PAYROLL PROFILES */}
          <Route
            path="/payroll-profile/create"
            element={
              <ProtectedRoute permission="manage_users">
                <PayrollProfileForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payroll-profiles"
            element={
              <ProtectedRoute permission="manage_users">
                <PayrollProfileList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payroll-profile/:id"
            element={
              <ProtectedRoute permission="manage_users">
                <PayrollProfileView />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payroll-profile/edit/:id"
            element={
              <ProtectedRoute permission="manage_users">
                <PayrollProfileEdit />
              </ProtectedRoute>
            }
          />

          {/* MODULE-4 — SALARY STRUCTURE */}
          <Route
            path="/salary-templates"
            element={
              <ProtectedRoute permission="manage_users">
                <SalaryTemplateList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/salary-template/new"
            element={
              <ProtectedRoute permission="manage_users">
                <SalaryTemplateForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/salary-template/edit/:id"
            element={
              <ProtectedRoute permission="manage_users">
                <SalaryTemplateForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/salary-preview/:id"
            element={
              <ProtectedRoute permission="manage_users">
                <SalaryPreview />
              </ProtectedRoute>
            }
          />

          <Route path="/assign-template/:id" element={<AssignTemplate />} />

        </Route>

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </AuthProvider>
  </BrowserRouter>
);
