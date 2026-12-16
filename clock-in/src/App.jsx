import { useState } from 'react'
import './App.css'
import Page from './Component/Login Page/Page'
import DashboardPage from './Component/Dashboard Page/DashboardPage'
import { Route, Routes } from "react-router" 

function App() {
  return (
    <div className="App">
      <Routes>
        // Ganti / dashboard nanti
        <Route path="/" element={<Page/>}/>
        <Route path="/dashboard" element={<DashboardPage/>}/>
      </Routes>
    </div>
  )
}

export default App
