import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const LeaveDetail = () => {
    const { id } = useParams();
    const [leave, setLeave] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchLeave = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/leave/detail/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    setLeave(response.data.leave);
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            }
        };
        fetchLeave();
    }, [id]);

    const changeStatus = async (id, status) => {
        try {
            const response = await axios.put(
                `http://localhost:5000/api/leave/${id}`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if (response.data.success) {
                navigate("/admin-dashboard/leaves");
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error.response.data.error);
            }
        }
    };

    if (!leave) {
        return <div className="flex justify-center items-center h-full">Loading...</div>;
    }

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">
                Leave Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="text-lg font-medium text-gray-800">
                        {leave.employeeId?.userId?.name}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Employee ID</p>
                    <p className="text-lg font-medium text-gray-800">
                        {leave.employeeId?.employeeId}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Leave Type</p>
                    <p className="text-lg font-medium text-gray-800">{leave.leaveType}</p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Reason</p>
                    <p className="text-lg font-medium text-gray-800">{leave.reason}</p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Department</p>
                    <p className="text-lg font-medium text-gray-800">
                        {leave.employeeId?.department?.dep_name}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Start Date</p>
                    <p className="text-lg font-medium text-gray-800">
                        {new Date(leave.startDate).toLocaleDateString()}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">End Date</p>
                    <p className="text-lg font-medium text-gray-800">
                        {new Date(leave.endDate).toLocaleDateString()}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">
                        {leave.status === "Pending" ? "Action" : "Status"}
                    </p>
                    {leave.status === "Pending" ? (
                        <div className="flex space-x-2">
                            <button
                                className="px-4 py-1 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
                                onClick={() => changeStatus(leave._id, "Approved")}
                            >
                                Approve
                            </button>
                            <button
                                className="px-4 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                                onClick={() => changeStatus(leave._id, "Rejected")}
                            >
                                Reject
                            </button>
                        </div>
                    ) : (
                        <p className="text-lg font-medium text-gray-800">{leave.status}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LeaveDetail;
