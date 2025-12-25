import { useEffect, useState } from "react";
import { Plus, Save, X } from "lucide-react";
import {
  EQUIPMENT_TYPES,
  EQUIPMENT_STATUS,
} from "../utils/constants";

const initialState = {
  name: "",
  type: "",
  status: "",
  lastCleanedDate: "",
};

export default function EquipmentForm({
  onSubmit,
  editingItem,
  loading,
  onCancelEdit,
}) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingItem) {
      setForm({
        ...editingItem,
        lastCleanedDate: editingItem.lastCleanedDate.split("T")[0],
      });
    }
  }, [editingItem]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(initialState);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        {editingItem ? <Save size={18} /> : <Plus size={18} />}
        {editingItem ? "Edit Equipment" : "Add Equipment"}
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Equipment Name"
          value={form.name}
          onChange={handleChange}
          className="col-span-2 border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          required
        />

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="border rounded-lg p-2"
          required
        >
          <option value="">Select Type</option>
          {EQUIPMENT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border rounded-lg p-2"
          required
        >
          <option value="">Select Status</option>
          {EQUIPMENT_STATUS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <input
          type="date"
          name="lastCleanedDate"
          value={form.lastCleanedDate}
          onChange={handleChange}
          className="border rounded-lg p-2 col-span-2"
          required
        />

        <div className="col-span-2 flex gap-3">
          <button
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
          >
            {editingItem ? <Save size={16} /> : <Plus size={16} />}
            {editingItem ? "Update" : "Add"}
          </button>

          {editingItem && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="flex items-center gap-2 border px-4 py-2 rounded-lg"
            >
              <X size={16} />
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
