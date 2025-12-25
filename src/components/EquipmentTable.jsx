import { Pencil, Trash2 } from "lucide-react";
import Loader from "./Loader";

const statusColors = {
  Active: "bg-green-100 text-green-700",
  Inactive: "bg-gray-200 text-gray-700",
  "Under Maintenance": "bg-yellow-100 text-yellow-700",
};

export default function EquipmentTable({
  equipment,
  onEdit,
  onDelete,
  loading,
}) {
  if (loading) return <Loader />;

  return (
    <div className="bg-white rounded-xl shadow-sm border mt-6 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-left">
          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Type</th>
            <th className="p-3">Status</th>
            <th className="p-3">Last Cleaned</th>
            <th className="p-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {equipment.slice(0,5).map((item) => (
            <tr
              key={item._id}
              className="border-t hover:bg-gray-50"
            >
              <td className="p-3 font-medium">{item.name}</td>
              <td className="p-3">{item.type}</td>
              <td className="p-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs ${statusColors[item.status]}`}
                >
                  {item.status}
                </span>
              </td>
              <td className="p-3">
                {new Date(item.lastCleanedDate).toLocaleDateString()}
              </td>
              <td className="p-3 flex justify-end gap-2">
                <button
                  onClick={() => onEdit(item)}
                  className="p-2 rounded hover:bg-blue-50 text-blue-600"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => onDelete(item._id)}
                  className="p-2 rounded hover:bg-red-50 text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}

          {equipment.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center p-6 text-gray-500">
                No equipment found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
