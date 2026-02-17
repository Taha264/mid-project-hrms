import {
    FaUsers,
    FaUser,
    FaTachometerAlt
} from "react-icons/fa";

export const HRSidebar = [
    {
        name: "Dashboard",
        path: "/hr-dashboard",
        icon: FaTachometerAlt,
    },
    {
        name: "Employees",
        path: "/hr-dashboard/employees",
        icon: FaUsers,
    },
    {
        name: "Profile",
        path: "/hr-dashboard/profile",
        icon: FaUser,
    },
];
