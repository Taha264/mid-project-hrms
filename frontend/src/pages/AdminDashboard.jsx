import { Outlet } from "react-router-dom";
import { useAuth } from "../context/authContext";
import AdminSidebarComponent from "../components/dashboard/AdminSidebar";
import Navbar from "../components/dashboard/Navbar";

const AdminDashboard = () => {
    const { user } = useAuth();
    return (
        <div className="flex">
            <AdminSidebarComponent />
            <div className="flex-1 ml-64 bg-gray-100 min-h-screen">
                <Navbar />
                <Outlet />
            </div>
        </div>
    );
};

export default AdminDashboard;
