import React from 'react';
import './FailedTask.css';
import { updateTaskStatus } from '../../utils/taskUtils';

const FailedTask = ({ data }) => {
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

  const retryTask = () => {
    updateTaskStatus(loggedInUser.data.email, data.taskTitle, 'active');
    window.location.reload();
  };

  return (
    <div className="failed-task-container">
      <div className="failed-task-card-item yellow">
        <div className="failed-task-card-header">
          <span className="failed-task-priority medium">{data.category}</span>
          <span className="failed-task-date">{data.taskDate}</span>
        </div>

        <div className="failed-task-card-body">
          <h3 className="failed-task-title">{data.taskTitle}</h3>
          <p className="failed-task-description">{data.taskDescription}</p>

          <div className="failed-task-action">
            <button className="btn-retry" onClick={retryTask}>
              Retry Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FailedTask;
