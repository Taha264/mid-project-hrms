import { NavLink } from "react-router-dom";
import { EmployeeSidebar as SidebarItems } from "../../utils/EmployeeSidebar";

const EmployeeSidebar = () => {
    return (
        <div className="bg-gray-800 text-white h-screen fixed left-0 top-0 bottom-0 w-64 space-y-2">
            <div className="bg-teal-600 h-16 flex items-center justify-center">
                <h3 className="text-2xl font-pacific text-center">Employee MS</h3>
            </div>
            <div className="px-4">
                {SidebarItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `${isActive ? "bg-teal-500" : ""
                            } flex items-center space-x-4 py-3 px-4 rounded hover:bg-teal-600 transition`
                        }
                        end
                    >
                        <item.icon />
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default EmployeeSidebar;
