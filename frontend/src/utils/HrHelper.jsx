import { useNavigate } from "react-router-dom";

export const columns = [
    {
        name: "Name",
        selector: (row) => row.name,
        sortable: true,
    },
    {
        name: "Email",
        selector: (row) => row.email,
        sortable: true,
    },
    {
        name: "Role",
        selector: (row) => row.role,
        sortable: true,
    },
    {
        name: "Action",
        selector: (row) => row.action,
    },
];

export const HrHelper = ({ id, onHrDelete }) => {
    const navigate = useNavigate();

    return (
        <div className="flex gap-2">
            <button
                className="px-3 py-1 bg-teal-600 text-white rounded"
                onClick={() => navigate(`/admin-dashboard/hr/edit/${id}`)}
            >
                Edit
            </button>
            <button
                className="px-3 py-1 bg-red-600 text-white rounded"
                onClick={() => onHrDelete(id)}
            >
                Delete
            </button>
        </div>
    );
};
