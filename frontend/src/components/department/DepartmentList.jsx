import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";

const DepartmentList = () => {
    const [departments, setDepartments] = useState([]);
    const [depLoading, setDepLoading] = useState(false);
    const [filteredDepartments, setFilteredDepartments] = useState([]);

    const onDepartmentDelete = async (id) => {
        const confirm = window.confirm(
            "Are you sure you want to delete this department?"
        );
        if (confirm) {
            try {
                const response = await axios.delete(
                    `http://localhost:5000/api/department/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    setDepartments(departments.filter((dep) => dep._id !== id));
                    setFilteredDepartments(
                        filteredDepartments.filter((dep) => dep._id !== id)
                    );
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            }
        }
    };

    const columns = [
        {
            name: "S No",
            selector: (row) => row.sno,
            width: "70px",
        },
        {
            name: "Department Name",
            selector: (row) => row.dep_name,
            sortable: true,
        },
        {
            name: "Action",
            selector: (row) => row.action,
        },
    ];

    useEffect(() => {
        const fetchDepartments = async () => {
            setDepLoading(true);
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/department",
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    let sno = 1;
                    const data = response.data.departments.map((dep) => ({
                        _id: dep._id,
                        sno: sno++,
                        dep_name: dep.dep_name,
                        action: (
                            <div className="flex space-x-3">
                                <Link
                                    to={`/admin-dashboard/department/${dep._id}`}
                                    className="px-3 py-1 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
                                >
                                    Edit
                                </Link>
                                <button
                                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                                    onClick={() => onDepartmentDelete(dep._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        ),
                    }));
                    setDepartments(data);
                    setFilteredDepartments(data);
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            } finally {
                setDepLoading(false);
            }
        };
        fetchDepartments();
    }, []);

    const filterDepartments = (e) => {
        const records = departments.filter((dep) =>
            dep.dep_name.toLowerCase().includes(e.target.value.toLowerCase())
        );
        setFilteredDepartments(records);
    };

    return (
        <div className="p-5">
            <div className="text-center">
                <h3 className="text-2xl font-bold">Manage Departments</h3>
            </div>
            <div className="flex justify-between items-center my-4">
                <input
                    type="text"
                    placeholder="Search by Dep Name"
                    className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 w-64"
                    onChange={filterDepartments}
                />
                <Link
                    to="/admin-dashboard/add-department"
                    className="px-4 py-2 bg-teal-600 rounded-md text-white hover:bg-teal-700 transition"
                >
                    Add New Department
                </Link>
            </div>
            <div className="mt-5">
                <DataTable
                    columns={columns}
                    data={filteredDepartments}
                    pagination
                    progressPending={depLoading}
                />
            </div>
        </div>
    );
};

export default DepartmentList;
