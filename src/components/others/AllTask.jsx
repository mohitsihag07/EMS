import React, { useContext } from 'react';
import './AllTask.css';
import { AuthContext } from '../../context/AuthProvider';

const AllTask = () => {
  const authData = useContext(AuthContext);

  if (!authData || !authData.employees) {
    return <p className="loading-text">Loading employee tasks...</p>;
  }

  return (
    <div className="alltask-wrapper">
      <h2 className="task-title">All Employee Task Summary</h2>

      <div className="task-header">
        <span>Employee Name</span>
        <span>New Task</span>
        <span>Active Task</span>
        <span>Completed</span>
        <span>Failed</span>
      </div>

      <div className="task-list">
        {authData.employees.map((employee, idx) => (
          <div className="task-row" key={idx}>
            <span className="emp-name">{employee.name}</span>
            <span className="new-task">{employee.taskCount.newTask}</span>
            <span className="active-task">{employee.taskCount.active}</span>
            <span className="completed-task">{employee.taskCount.completed}</span>
            <span className="failed-task">{employee.taskCount.failed}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTask;
