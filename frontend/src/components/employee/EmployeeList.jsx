import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";
import { useAuth } from "../../context/authContext";

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [empLoading, setEmpLoading] = useState(false);
    const [filteredEmployees, setFilteredEmployees] = useState([]);
    const navigate = useNavigate();
    const { user } = useAuth();

    const baseRoute = user?.role === 'hr' ? '/hr-dashboard' : '/admin-dashboard';

    const handleDelete = async (id) => {
        const confirm = window.confirm("Are you sure you want to delete this employee?");
        if (confirm) {
            try {
                const response = await axios.delete(
                    `http://localhost:5000/api/employee/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    setEmployees(employees.filter((emp) => emp._id !== id));
                    setFilteredEmployees(filteredEmployees.filter((emp) => emp._id !== id));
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
            name: "Name",
            selector: (row) => row.name,
            sortable: true,
        },
        {
            name: "Department",
            selector: (row) => row.dep_name,
            sortable: true,
        },
        {
            name: "DOB",
            selector: (row) => row.dob,
            sortable: true,
        },
        {
            name: "Action",
            selector: (row) => row.action,
            width: "250px",
        },
    ];

    const fetchEmployees = async () => {
        setEmpLoading(true);
        try {
            const response = await axios.get(
                "http://localhost:5000/api/employee",
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if (response.data.success) {
                let sno = 1;
                const data = response.data.employees.map((emp) => ({
                    _id: emp._id,
                    sno: sno++,
                    name: emp.userId.name,
                    dep_name: emp.department.dep_name,
                    dob: new Date(emp.dob).toLocaleDateString(),
                    action: (
                        <div className="flex space-x-2">
                            <Link
                                to={`${baseRoute}/employees/${emp._id}`}
                                className="px-3 py-1 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
                            >
                                View
                            </Link>
                            <Link
                                to={`${baseRoute}/employees/edit/${emp._id}`}
                                className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                            >
                                Edit
                            </Link>
                            <button
                                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                                onClick={() => handleDelete(emp._id)}
                            >
                                Delete
                            </button>
                        </div>
                    ),
                }));
                setEmployees(data);
                setFilteredEmployees(data);
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error.response.data.error);
            }
        } finally {
            setEmpLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const filterEmployees = (e) => {
        const records = employees.filter((emp) =>
            emp.name.toLowerCase().includes(e.target.value.toLowerCase())
        );
        setFilteredEmployees(records);
    };

    return (
        <div className="p-5">
            <div className="text-center">
                <h3 className="text-2xl font-bold">Manage Employees</h3>
            </div>
            <div className="flex justify-between items-center my-4">
                <input
                    type="text"
                    placeholder="Search by Name"
                    className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 w-64"
                    onChange={filterEmployees}
                />
                <Link
                    to={`${baseRoute}/add-employee`}
                    className="px-4 py-2 bg-teal-600 rounded-md text-white hover:bg-teal-700 transition"
                >
                    Add New Employee
                </Link>
            </div>
            <div className="mt-5">
                <DataTable
                    columns={columns}
                    data={filteredEmployees}
                    pagination
                    progressPending={empLoading}
                />
            </div>
        </div>
    );
};

export default EmployeeList;
