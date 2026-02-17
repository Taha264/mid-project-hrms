import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import PrivateRoutes from "./utils/PrivateRoutes";
import RoleBaseRoutes from "./utils/RoleBaseRoutes";
import AdminSummary from "./components/dashboard/AdminSummary";
import DepartmentList from "./components/department/DepartmentList";
import AddDepartment from "./components/department/AddDepartment";
import EditDepartment from "./components/department/EditDepartment";
import EmployeeList from "./components/employee/EmployeeList";
import AddEmployee from "./components/employee/AddEmployee";
import ViewEmployee from "./components/employee/ViewEmployee";
import EditEmployee from "./components/employee/EditEmployee";
import LeaveListAdmin from "./components/leave/LeaveListAdmin";
import LeaveDetail from "./components/leave/LeaveDetail";
import LeaveList from "./components/leave/LeaveList";
import AddLeave from "./components/leave/AddLeave";
import HRDashboard from "./pages/HRDashboard";
import HRList from "./components/dashboard/HRList";
import AddHR from "./components/dashboard/AddHR";
import EditHR from "./components/dashboard/EditHR";
import Profile from "./components/EmployeeDashboard/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin-dashboard" />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRole={["admin"]}>
                <AdminDashboard />
              </RoleBaseRoutes>
            </PrivateRoutes>
          }
        >
          <Route index element={<AdminSummary />}></Route>
          <Route path="/admin-dashboard/departments" element={<DepartmentList />}></Route>
          <Route path="/admin-dashboard/add-department" element={<AddDepartment />}></Route>
          <Route path="/admin-dashboard/department/:id" element={<EditDepartment />}></Route>
          <Route path="/admin-dashboard/employees" element={<EmployeeList />}></Route>
          <Route path="/admin-dashboard/add-employee" element={<AddEmployee />}></Route>
          <Route path="/admin-dashboard/employees/:id" element={<ViewEmployee />}></Route>
          <Route path="/admin-dashboard/employees/edit/:id" element={<EditEmployee />}></Route>
          <Route path="/admin-dashboard/leaves" element={<LeaveListAdmin />}></Route>
          <Route path="/admin-dashboard/leaves/:id" element={<LeaveDetail />}></Route>
          <Route path="/admin-dashboard/hr" element={<HRList />}></Route>
          <Route path="/admin-dashboard/add-hr" element={<AddHR />}></Route>
          <Route path="/admin-dashboard/hr/edit/:id" element={<EditHR />}></Route>
        </Route>
        <Route
          path="/hr-dashboard"
          element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRole={["hr"]}>
                <HRDashboard />
              </RoleBaseRoutes>
            </PrivateRoutes>
          }
        >
          <Route index element={<AdminSummary />}></Route>
          <Route path="/hr-dashboard/employees" element={<EmployeeList />}></Route>
          <Route path="/hr-dashboard/add-employee" element={<AddEmployee />}></Route>
          <Route path="/hr-dashboard/employees/:id" element={<ViewEmployee />}></Route>
          <Route path="/hr-dashboard/employees/edit/:id" element={<EditEmployee />}></Route>
          <Route path="/hr-dashboard/profile" element={<Profile />}></Route>
        </Route>
        <Route
          path="/employee-dashboard"
          element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRole={["admin", "employee"]}>
                <EmployeeDashboard />
              </RoleBaseRoutes>
            </PrivateRoutes>
          }
        >
          <Route index element={<AdminSummary />}></Route>
          <Route path="/employee-dashboard/profile" element={<Profile />}></Route>
          <Route path="/employee-dashboard/leaves" element={<LeaveList />}></Route>
          <Route path="/employee-dashboard/add-leave" element={<AddLeave />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
