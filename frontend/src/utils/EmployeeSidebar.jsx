import {
    FaCalendarAlt,
    FaCog,
    FaTachometerAlt,
    FaUser
} from "react-icons/fa";

export const EmployeeSidebar = [
    {
        name: "Dashboard",
        path: "/employee-dashboard",
        icon: FaTachometerAlt,
    },
    {
        name: "My Profile",
        path: `/employee-dashboard/profile`,
        icon: FaUser,
    },
    {
        name: "Leaves",
        path: `/employee-dashboard/leaves`,
        icon: FaCalendarAlt,
    },
];
