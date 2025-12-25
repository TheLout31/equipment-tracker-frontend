import { useState } from "react";
import EquipmentForm from "../components/EquipmentForm";
import EquipmentTable from "../components/EquipmentTable";
import { useEquipment } from "../hooks/useEquipment";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { EQUIPMENT_STATUS, EQUIPMENT_TYPES } from "../utils/constants";

export default function EquipmentPage() {
  const {
    equipment,
    editingItem,
    setEditingItem,
    handleAdd,
    handleUpdate,
    handleDelete,
    fetchEquipment,
    filterEquipment,
    loading,
  } = useEquipment();

  const [filter, setFilter] = useState("");
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    console.log(event.target.value);
    setFilter(event.target.value);
    filterEquipment(event.target.value);
  };

  const handleStatus = (event) => {
    console.log(event.target.value);
    setStatus(event.target.value);
    filterEquipment(event.target.value);
  }

  const handleSubmit = (data) => {
    if (editingItem) {
      handleUpdate(editingItem._id, data);
    } else {
      handleAdd(data);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-5xl mx-auto p-6 ">
        <h1 className="text-2xl font-semibold mb-6">Equipment Management</h1>

        <EquipmentForm
          onSubmit={handleSubmit}
          editingItem={editingItem}
          loading={loading}
          onCancelEdit={() => setEditingItem(null)}
        />

        <Box
          sx={{
            mt: 2,
            display: "flex",
            alignItems: "center",
            
            gap: 2,
          }}
        >
          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel id="type-filter-label">Type</InputLabel>
            <Select
              labelId="type-filter-label"
              value={filter}
              label="Type"
              onChange={handleChange}
            >
              <MenuItem value="">
                <em>All</em>
              </MenuItem>

              {EQUIPMENT_TYPES.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

           <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel id="type-filter-label">Status</InputLabel>
            <Select
              labelId="type-filter-label"
              value={status}
              label="Status"
              onChange={handleStatus}
            >
              <MenuItem value="">
                <em>All</em>
              </MenuItem>

              {EQUIPMENT_STATUS.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <EquipmentTable
          equipment={equipment}
          onEdit={setEditingItem}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>
    </div>
  );
}
