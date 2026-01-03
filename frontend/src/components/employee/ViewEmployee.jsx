import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const ViewEmployee = () => {
    const { id } = useParams();
    const [employee, setEmployee] = useState(null);

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/employee/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    setEmployee(response.data.employee);
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            }
        };
        fetchEmployee();
    }, [id]);

    if (!employee) {
        return <div className="flex justify-center items-center h-full">Loading...</div>;
    }

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">
                Employee Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="text-lg font-medium text-gray-800">
                        {employee.userId.name}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-lg font-medium text-gray-800">
                        {employee.userId.email}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Employee ID</p>
                    <p className="text-lg font-medium text-gray-800">
                        {employee.employeeId}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Date of Birth</p>
                    <p className="text-lg font-medium text-gray-800">
                        {new Date(employee.dob).toLocaleDateString()}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Gender</p>
                    <p className="text-lg font-medium text-gray-800">{employee.gender}</p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Department</p>
                    <p className="text-lg font-medium text-gray-800">
                        {employee.department.dep_name}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Marital Status</p>
                    <p className="text-lg font-medium text-gray-800">
                        {employee.maritalStatus}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Salary</p>
                    <p className="text-lg font-medium text-gray-800">${employee.salary}</p>
                </div>
            </div>
        </div>
    );
};

export default ViewEmployee;
