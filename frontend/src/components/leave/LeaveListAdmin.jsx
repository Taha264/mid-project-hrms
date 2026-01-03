import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";

const LeaveListAdmin = () => {
    const [leaves, setLeaves] = useState([]);
    const [filteredLeaves, setFilteredLeaves] = useState([]);
    let sno = 1;

    const columns = [
        {
            name: "S No",
            selector: (row) => row.sno,
            width: "70px",
        },
        {
            name: "Employee ID",
            selector: (row) => row.employeeId,
            width: "120px",
        },
        {
            name: "Name",
            selector: (row) => row.name,
            width: "130px",
        },
        {
            name: "Leave Type",
            selector: (row) => row.leaveType,
            width: "130px",
        },
        {
            name: "Department",
            selector: (row) => row.department,
            width: "150px",
        },
        {
            name: "Days",
            selector: (row) => row.days,
            width: "80px",
        },
        {
            name: "Status",
            selector: (row) => row.status,
            width: "100px",
        },
        {
            name: "Action",
            selector: (row) => row.action,
            center: "true",
        },
    ];

    const fetchLeaves = async () => {
        try {
            const response = await axios.get(
                `http://localhost:5000/api/leave`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if (response.data.success) {
                let sno = 1;
                const data = response.data.leaves.map((leave) => {
                    const startDate = new Date(leave.startDate);
                    const endDate = new Date(leave.endDate);
                    const diffTime = Math.abs(endDate - startDate);
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    return {
                        _id: leave._id,
                        sno: sno++,
                        employeeId: leave.employeeId?.employeeId,
                        name: leave.employeeId?.userId?.name,
                        leaveType: leave.leaveType,
                        department: leave.employeeId?.department?.dep_name,
                        days: diffDays,
                        status: leave.status,
                        action: (
                            <Link
                                to={`/admin-dashboard/leaves/${leave._id}`}
                                className="px-4 py-1 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
                            >
                                View
                            </Link>
                        ),
                    };
                });
                setLeaves(data);
                setFilteredLeaves(data);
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

    const filterByInput = (e) => {
        const data = leaves.filter((leave) =>
            leave.employeeId
                .toLowerCase()
                .includes(e.target.value.toLowerCase())
        );
        setFilteredLeaves(data);
    };

    const filterByButton = (status) => {
        const data = leaves.filter((leave) =>
            leave.status.toLowerCase().includes(status.toLowerCase())
        );
        setFilteredLeaves(data);
    };

    return (
        <div className="p-6">
            <div className="text-center">
                <h3 className="text-2xl font-bold">Manage Leaves</h3>
            </div>
            <div className="flex justify-between items-center my-4">
                <input
                    type="text"
                    placeholder="Search By Emp ID"
                    className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 w-64"
                    onChange={filterByInput}
                />
                <div className="space-x-3">
                    <button
                        className="px-4 py-1 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
                        onClick={() => filterByButton("pending")}
                    >
                        Pending
                    </button>
                    <button
                        className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition"
                        onClick={() => filterByButton("approved")}
                    >
                        Approved
                    </button>
                    <button
                        className="px-4 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                        onClick={() => filterByButton("rejected")}
                    >
                        Rejected
                    </button>
                </div>
            </div>
            <DataTable columns={columns} data={filteredLeaves} pagination />
        </div>
    );
};

export default LeaveListAdmin;
