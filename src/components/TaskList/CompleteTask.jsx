import React from 'react';
import './CompleteTask.css';
import { updateTaskStatus } from '../../utils/taskUtils';

const CompleteTask = ({ data }) => {
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

  const handleReopen = () => {
    updateTaskStatus(loggedInUser.data.email, data.taskTitle, 'active');
    window.location.reload();
  };

  return (
    <div className="complete-task-container">
      <div className="complete-task-card-item blue">
        <div className="complete-task-card-header">
          <span className="complete-task-priority low">{data.category}</span>
          <span className="complete-task-date">{data.taskDate}</span>
        </div>

        <div className="complete-task-card-body">
          <h3 className="complete-task-title">{data.taskTitle}</h3>
          <p className="complete-task-description">{data.taskDescription}</p>

          <div className="complete-task-action">
            <button className="btn-complete" onClick={handleReopen}>
              Reopen Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompleteTask;
