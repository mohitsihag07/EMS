import React from 'react';
import Header from '../others/Header';
import './EmployeeDashboard.css';
import TaskListNumbers from '../others/TaskListNumbers.jsx';
import TaskList from '../TaskList/TaskList.jsx';

const EmployeeDashboard = (props) => {
  // ✅ Fix: correctly reference props.data instead of undefined variable "data"
  if (!props.data) return null;

  return (
    <div className="employee-dashboard p-20">
      <Header changeUser={props.changeUser} data={props.data} />
      <div className="dashboard-content">
        <TaskListNumbers data={props.data} />
        <TaskList data={props.data} />
      </div>
    </div>
  );
};

export default EmployeeDashboard;
