import { Outlet } from "react-router-dom";
import { useAuth } from "../context/authContext";
import EmployeeSidebar from "../components/EmployeeDashboard/EmployeeSidebar";
import Navbar from "../components/dashboard/Navbar";

const EmployeeDashboard = () => {
    const { user } = useAuth();
    return (
        <div className="flex">
            <EmployeeSidebar />
            <div className="flex-1 ml-64 bg-gray-100 min-h-screen">
                <Navbar />
                <Outlet />
            </div>
        </div>
    );
};

export default EmployeeDashboard;
