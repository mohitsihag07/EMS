import React from 'react';
import './TaskList.css';
import AcceptTask from './AcceptTask';
import NewTask from './NewTask';
import FailedTask from './FailedTask';
import CompleteTask from './CompleteTask';

const TaskList = ({ data }) => {
  console.log("TaskList received data:", data);

  // Validate input
  if (!data || !Array.isArray(data.tasks)) {
    return (
      <div className="">
        <p style={{ textAlign: "center", marginTop: "20px", color: "#555" }}>
          ⚠️ No tasks found or invalid data.
        </p>
      </div>
    );
  }

  return (
    <div className="task-cards-wrapper">
      {data.tasks.map((task, idx) => {
        if (task.active) {
          return <AcceptTask key={idx} data={task} />;
        }
        if (task.newTask) {
          return <NewTask key={idx} data={task} />;
        }
        if (task.completed) {
          return <CompleteTask key={idx} data={task} />;
        }
        if (task.failed) {
          return <FailedTask key={idx} data={task} />;
        }
        return null;
      })}
    </div>
  );
};

export default TaskList;
