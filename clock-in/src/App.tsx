import './App.css'
import Page from './Component/Login Page/Page'
import DashboardPage from './Component/Dashboard Page/DashboardPage'
import { Navigate, Route, Routes } from "react-router" 
import RequireAuth from './Component/Auth/RequireAuth'
import DashboardLayout from './Component/Dashboard Page/DashboardLayout'
import ManagePage from './Component/Dashboard Page/ManagePage'

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Page/>}/>

        <Route element={<RequireAuth />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/manage" element={<ManagePage />} />
          </Route>
        </Route>
      </Routes>
    </div>
  )
}

export default App
