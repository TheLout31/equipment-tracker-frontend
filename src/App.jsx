import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import EquipmentPage from './pages/EquimentPages';
import { ToastContainer } from 'react-toastify';

function App() {
  
    return <>
    <ToastContainer/>
    <EquipmentPage />
    </>;
  
}

export default App
