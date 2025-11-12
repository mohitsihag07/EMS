import React, { useContext, useState, useEffect } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/DashBoard/EmployeeDashboard'
import AdminDashboard from './components/DashBoard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'
import { data } from 'react-router-dom'
import { setLocalStorage, getLocalStorage } from './utils/localStorage';

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUser, setLoggedInUser] = useState(null)
  const authData = useContext(AuthContext)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUser(userData.data)
      console.log(userData);
      
    }

  },[])


useEffect(() => {
  setLocalStorage(); // seeds only if not already saved
  const { employees, admin } = getLocalStorage();
  console.log(employees, admin);
}, []);


const handleLogin = (email, password) => {
  if (email === 'admin@me.com' && password === '123') {
    setUser('admin');
    localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }));
    return;
  } 
  else if (authData && Array.isArray(authData.employees)) {
    const employee = authData.employees.find(e => e.email === email && e.password === password);
    if (employee) {
      setUser('employee');
      setLoggedInUser(employee);
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }));
      return;
    }
  }
  alert('Invalid credentials');
}


  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashboard changeUser={setUser}/> : (user == 'employee' ? <EmployeeDashboard changeUser = {setUser} data={loggedInUser} /> : null)}
    </>
  )
}

export default App
