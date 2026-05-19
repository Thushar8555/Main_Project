import React from 'react'
import { Navigate } from 'react-router-dom'

function AdminProtectedRoute({ children }) {

    // get logged in user
    const user = JSON.parse(sessionStorage.getItem("user"))

    // check role
    if (user?.role === "admin") {
        return children
    }
    else {
        return <Navigate to='/' />
    }
}

export default AdminProtectedRoute