import './App.css'
import Page from './Component/Login Page/Page'
import DashboardPage from './Component/Dashboard Page/DashboardPage'
import { Navigate, Route, Routes } from "react-router" 

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Page/>}/>
        <Route path="/dashboard" element={<DashboardPage/>}/>
      </Routes>
    </div>
  )
}

export default App
