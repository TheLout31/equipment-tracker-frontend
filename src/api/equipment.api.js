import { toast } from "react-toastify";

// const BASE_URL = "http://localhost:3000/api/equipment/";
const BASE_URL = "https://equip-tracker-backend.vercel.app/api/equipment/"

export const getEquipment = async () => {
  try {
    const res = await fetch(BASE_URL);
    return res.json();
  } catch (error) {
    toast.error(error);
  }
};

export const addEquipment = async (data) => {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  } catch (error) {
    toast.error(error);
  }
};

export const updateEquipment = async (id, data) => {
  try {
    const res = await fetch(`${BASE_URL}${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  } catch (error) {
    toast.error(error);
  }
};
export const deleteEquipment = async (id) => {
  try {
    await fetch(`${BASE_URL}${id}`, { method: "DELETE" });
  } catch (error) {
    toast.error(error);
  }
};
