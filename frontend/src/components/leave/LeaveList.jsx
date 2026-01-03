import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";
import { useAuth } from "../../context/authContext";

const columns = [
    {
        name: "S No",
        selector: (row) => row.sno,
        width: "70px",
    },
    {
        name: "Leave Type",
        selector: (row) => row.leaveType,
    },
    {
        name: "From",
        selector: (row) => row.startDate,
    },
    {
        name: "To",
        selector: (row) => row.endDate,
    },
    {
        name: "Description",
        selector: (row) => row.reason,
    },
    {
        name: "Status",
        selector: (row) => row.status,
    },
];

const LeaveList = () => {
    const [leaves, setLeaves] = useState([]);
    const { user } = useAuth();
    let sno = 1;

    const fetchLeaves = async () => {
        try {
            const response = await axios.get(
                `http://localhost:5000/api/leave/${user._id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if (response.data.success) {
                const data = response.data.leaves.map((leave) => ({
                    _id: leave._id,
                    sno: sno++,
                    leaveType: leave.leaveType,
                    startDate: new Date(leave.startDate).toLocaleDateString(),
                    endDate: new Date(leave.endDate).toLocaleDateString(),
                    reason: leave.reason,
                    status: leave.status,
                }));
                setLeaves(data);
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error.message);
            }
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    return (
        <div className="p-6">
            <div className="text-center">
                <h3 className="text-2xl font-bold">Manage Leaves</h3>
            </div>
            <div className="flex justify-end my-4">
                <Link
                    to="/employee-dashboard/add-leave"
                    className="px-4 py-2 bg-teal-600 rounded-md text-white hover:bg-teal-700 transition"
                >
                    Add New Leave
                </Link>
            </div>
            <DataTable columns={columns} data={leaves} pagination />
        </div>
    );
};

export default LeaveList;
