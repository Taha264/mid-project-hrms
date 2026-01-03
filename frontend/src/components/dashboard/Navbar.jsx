import { NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { useAuth } from "../../context/authContext";

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <div className="flex items-center justify-between h-16 bg-teal-600 px-6 text-white">
            <button className="text-xl">
                <FaBars />
            </button>
            <p className="font-medium">Welcome, {user.name}</p>
            <button
                className="px-4 py-1 bg-teal-700 hover:bg-teal-800 rounded-md transition"
                onClick={logout}
            >
                Logout
            </button>
        </div>
    );
};

export default Navbar;
