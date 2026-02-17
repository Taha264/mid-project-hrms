import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/authContext'
import axios from 'axios'

const Profile = () => {
    const { user } = useAuth()
    const [employee, setEmployee] = useState(null)

    useEffect(() => {
        const fetchEmployee = async () => {
            if (user && user.role === 'employee') {
                try {
                    const response = await axios.get(`http://localhost:5000/api/employee/${user._id}`, {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem('token')}`
                        }
                    })
                    if (response.data.success) {
                        setEmployee(response.data.employee)
                    }
                } catch (error) {
                    console.log(error)
                }
            }
        }
        fetchEmployee()
    }, [user])

    if (!user) {
        return <div>Loading...</div>
    }

    return (
        <div className="max-w-4xl mx-auto mt-10 p-8 bg-white shadow-md rounded-md">
            <h2 className="text-2xl font-bold mb-6">Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Name</label>
                    <p className="p-2 border rounded bg-gray-50">{user.name}</p>
                </div>
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Role</label>
                    <p className="p-2 border rounded bg-gray-50 capitalize">{user.role}</p>
                </div>
                {/* ID - displayed for all to verify */}
                <div>
                    <label className="block text-gray-700 font-bold mb-2">User ID</label>
                    <p className="p-2 border rounded bg-gray-50">{user._id}</p>
                </div>

                {employee && (
                    <>
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Email</label>
                            <p className="p-2 border rounded bg-gray-50">{employee.userId.email}</p>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Employee ID</label>
                            <p className="p-2 border rounded bg-gray-50">{employee.employeeId}</p>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Date of Birth</label>
                            <p className="p-2 border rounded bg-gray-50">{new Date(employee.dob).toLocaleDateString()}</p>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Gender</label>
                            <p className="p-2 border rounded bg-gray-50 capitalize">{employee.gender}</p>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Department</label>
                            <p className="p-2 border rounded bg-gray-50">{employee.department.dep_name}</p>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Marital Status</label>
                            <p className="p-2 border rounded bg-gray-50 capitalize">{employee.maritalStatus}</p>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-bold mb-2">Designation</label>
                            <p className="p-2 border rounded bg-gray-50 capitalize">{employee.designation}</p>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default Profile
