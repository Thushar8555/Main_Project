
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Landingpage from './Users/Pages/Landingpage'
import Home from './Users/Pages/Home'
import Contact from './Users/Pages/Contact'
import Profile from './Users/Pages/Profile'
import Viewall from './Users/Pages/Viewall'
import Auth from './Pages/Auth'

import PropertyPage from './Users/Pages/PropertyPage'
import Edit from './Users/Components/Edit'
import Propertyuploadpage from './Users/Pages/Propertyuploadpage'
import Editproperty from './Users/Pages/Editproperty'
import Forsell from './Users/Pages/Forsell'
import Forrent from './Users/Pages/Forrent'
import AdminControl from './Admin/AdminControl'
import AdminProtectedRoute from './Components/AdminProtectedRoute'

function App() {
  

  return (
    <>
<Routes>
  <Route path='/' element={<Landingpage/>}/>
  <Route path='/auth' element={<Auth/>}/>
  <Route path='/home' element={<Home/>}/>
  <Route path='/contact' element={<Contact/>}/>
  <Route path='/profile' element={<Profile/>}/>
 <Route
  path='/view-all'
  element={<Viewall key={window.location.pathname + window.location.search} />}
/>
  {/* <Route path='/login' element={<Auth/>}/>
  <Route path='/register' element={<Register/>}/> */}
 <Route path="/property/:id" element={<PropertyPage />} />
  <Route path='/edit' element={<Edit/>}/>
  <Route path='/propertyuploadpage' element={<Propertyuploadpage/>}/>
  // It must look like this:
<Route path="/edit-property/:id" element={<Editproperty />} />
  <Route path='/sell' element={<Forsell/>}/>
  <Route path='/rent' element={<Forrent/>}/>

  {/* Admin */}
<Route
   path='/admin-control'
   element={
      <AdminProtectedRoute>
         <AdminControl/>
      </AdminProtectedRoute>
   }
/>

</Routes>
    </>
  )
}

export default App
