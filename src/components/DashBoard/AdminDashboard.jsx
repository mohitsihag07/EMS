import React from 'react';
import Header from '../others/Header';
import './AdminDashboard.css';
import CreateTask from '../others/CreateTask.jsx';
import AllTask from '../others/AllTask.jsx';

const AdminDashboard = (props) => {
  return (
    <div className="admin-dashboard-container">
      <Header changeUser = {props.changeUser}/>
      <CreateTask/>
      <AllTask/>
    </div>
  );
};

export default AdminDashboard;
