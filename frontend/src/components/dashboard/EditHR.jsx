import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const EditHR = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [hr, setHr] = useState({
        name: '',
        email: '',
    })
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchHR = async () => {
            setLoading(true)
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/hr/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                )
                if (response.data.success) {
                    setHr({
                        name: response.data.hr.name,
                        email: response.data.hr.email
                    })
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error)
                }
            } finally {
                setLoading(false)
            }
        }
        fetchHR()
    }, [id])

    const handleChange = (e) => {
        const { name, value } = e.target
        setHr({ ...hr, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.put(
                `http://localhost:5000/api/hr/${id}`,
                hr,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            )
            if (response.data.success) {
                navigate("/admin-dashboard/hr")
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error.response.data.error)
            }
        }
    }

    if (loading) return <div>Loading...</div>

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96">
            <h2 className="text-2xl font-bold mb-6">Edit HR</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={hr.name}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-teal-500"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={hr.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-teal-500"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-teal-600 text-white font-bold py-2 px-4 rounded hover:bg-teal-700"
                >
                    Update HR
                </button>
            </form>
        </div>
    )
}

export default EditHR
