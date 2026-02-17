import { Outlet } from 'react-router-dom';
import Navbar from '../components/dashboard/Navbar';
import HRSidebarComponent from '../components/dashboard/HRSidebar';

const HRDashboard = () => {
    return (
        <div className="flex">
            <HRSidebarComponent />
            <div className="flex-1 ml-64 bg-gray-100 h-screen">
                <Navbar />
                <Outlet />
            </div>
        </div>
    );
};

export default HRDashboard;
