import React from 'react';
import './TaskListNumbers.css';

const TaskListNumbers = ({data}) => {
  return (
    <div className="task-list-container">
      <div className="task-card red">
        <h2>{data.taskCount.newTask}</h2>
        <h3>New Task</h3>
      </div>

      <div className="task-card blue">
        <h2>{data.taskCount.completed}</h2>
        <h3>Completed</h3>
      </div>

      <div className="task-card green">
        <h2>{data.taskCount.active}</h2>
        <h3>Active</h3>
      </div>

      <div className="task-card yellow">
        <h2>{data.taskCount.failed}</h2>
        <h3>Failed</h3>
      </div>
    </div>
  );
};

export default TaskListNumbers;
    