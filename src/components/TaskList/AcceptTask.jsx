import React from 'react';
import './AcceptTask.css';
import { updateTaskStatus } from '../../utils/taskUtils';

const AcceptTask = ({ data }) => {
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

  const markCompleted = () => {
    updateTaskStatus(loggedInUser.data.email, data.taskTitle, 'completed');
    window.location.reload();
  };

  const markFailed = () => {
    updateTaskStatus(loggedInUser.data.email, data.taskTitle, 'failed');
    window.location.reload();
  };

  return (
    <div className="accept-task-container">
      <div className="accept-task-card-item red">
        <div className="accept-task-card-header">
          <span className="accept-task-priority high">{data.category}</span>
          <span className="accept-task-date">{data.taskDate}</span>
        </div>

        <div className="accept-task-card-body">
          <h3 className="accept-task-title">{data.taskTitle}</h3>
          <p className="accept-task-description">{data.taskDescription}</p>

          <div className="accept-task-buttons">
            <button className="btn-completed" onClick={markCompleted}>
              Mark as Completed
            </button>
            <button className="btn-failed" onClick={markFailed}>
              Mark as Failed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcceptTask;
