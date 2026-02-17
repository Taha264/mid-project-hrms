import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { columns, HrHelper } from '../../utils/HrHelper'
import DataTable from 'react-data-table-component'

const HRList = () => {
    const [hrs, setHrs] = useState([])
    const [loading, setLoading] = useState(false)

    const handleDelete = async (id) => {
        const confirm = window.confirm("Are you sure you want to delete this HR?");
        if (confirm) {
            try {
                const response = await axios.delete(
                    `http://localhost:5000/api/hr/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    setHrs(hrs.filter((hr) => hr._id !== id));
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            }
        }
    };

    useEffect(() => {
        const fetchHrs = async () => {
            setLoading(true)
            try {
                const response = await axios.get("http://localhost:5000/api/hr", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                })
                if (response.data.success) {
                    let data = await response.data.hrs.map((hr) => {
                        return {
                            _id: hr._id,
                            name: hr.name,
                            email: hr.email,
                            role: hr.role,
                            action: (<HrHelper id={hr._id} onHrDelete={handleDelete} />)
                        }
                    })
                    setHrs(data)
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error)
                }
            } finally {
                setLoading(false)
            }
        }
        fetchHrs()
    }, [])

    return (
        <div className='p-5'>
            <div className="text-center">
                <h3 className="text-2xl font-bold">Manage HR Users</h3>
            </div>
            <div className="flex justify-between items-center">
                <input
                    type="text"
                    placeholder="Search By Name"
                    className="px-4 py-0.5 border"
                />
                <Link
                    to="/admin-dashboard/add-hr"
                    className="px-4 py-1 bg-teal-600 rounded text-white"
                >
                    Add New HR
                </Link>
            </div>
            <div className="mt-5">
                <DataTable columns={columns} data={hrs} pagination />
            </div>
        </div>
    )
}

export default HRList
