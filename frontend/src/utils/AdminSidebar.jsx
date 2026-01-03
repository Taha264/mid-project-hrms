import { useNavigate } from "react-router-dom";
import {
    FaBuilding,
    FaCalendarAlt,
    FaCog,
    FaMoneyBillWave,
    FaTachometerAlt,
    FaUsers
} from "react-icons/fa";

export const AdminSidebar = [
    {
        name: "Dashboard",
        path: "/admin-dashboard",
        icon: FaTachometerAlt,
    },
    {
        name: "Employee",
        path: "/admin-dashboard/employees",
        icon: FaUsers,
    },
    {
        name: "Department",
        path: "/admin-dashboard/departments",
        icon: FaBuilding,
    },
    {
        name: "Leave",
        path: "/admin-dashboard/leaves",
        icon: FaCalendarAlt,
    },
];
