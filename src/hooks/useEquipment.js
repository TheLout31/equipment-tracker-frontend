import { useEffect, useState } from "react";
import {
  getEquipment,
  addEquipment,
  updateEquipment,
  deleteEquipment,
} from "../api/equipment.api";
import { toast } from "react-toastify";

export const useEquipment = () => {
  const [equipment, setEquipment] = useState([]);
  const [allEquipment, setAllEquipment] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchEquipment = async () => {
    try {
      setLoading(true);

      const data = await getEquipment();
      setEquipment(data);
      setAllEquipment(data);
    } catch (error) {
      console.error("Failed to fetch equipment", error);
    } finally {
      setLoading(false);
    }
  };

  const filterEquipment = (filter) => {
    if (!filter) {
      setEquipment(allEquipment);
      return;
    }
  

    let filtered = allEquipment.filter(
      (item) => item.type === filter || item.status === filter
    );

    setEquipment(filtered);
  }; 

  useEffect(() => {
    fetchEquipment();
  }, []);

  const handleAdd = async (item) => {
    setLoading(true);
    await addEquipment(item);
    await fetchEquipment();
    setLoading(false);
    toast.success("New Equipment Added!!");
  };

  const handleUpdate = async (id, item) => {
    setLoading(true);
    await updateEquipment(id, item);
    setEditingItem(null);
    await fetchEquipment();
    setLoading(false);
    toast.success("Equipment Updated!!");
  };

  const handleDelete = async (id) => {
    setLoading(true);
    await deleteEquipment(id);
    await fetchEquipment();
    setLoading(false);
    toast.success("Equipment Deleted!!");
  };

  return {
    equipment,
    editingItem,
    setEditingItem,
    handleAdd,
    handleUpdate,
    fetchEquipment,
    filterEquipment,
    handleDelete,
    loading,
  };
};
