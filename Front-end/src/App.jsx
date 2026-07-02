import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import StudentsPage from './pages/StudentsPage'
import TeachersPage from './pages/TeachersPage'
import Layout from './layout/Layout'
import ClassesPage from './pages/ClassesPage'
import EnrollmentsPage from './pages/EnrollmentsPage'
import ReportsPage from './pages/ReportsPage'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<HomePage />}/>
        <Route path='/Login' element={<LoginPage />}/>

         {/* Layout */}
        <Route element={<Layout />}>

          <Route index path="/Dashboard" element={<DashboardPage />} />

          <Route path="/students" element={<StudentsPage />} />

          <Route path="/teachers" element={<TeachersPage />} />

          <Route path="/classes" element={<ClassesPage />} />
          <Route path='/enrollments' element={<EnrollmentsPage />}/>
          <Route path='/reports' element={<ReportsPage />}/>

        </Route>
      </Routes>
    </div>
  )
}

export default App