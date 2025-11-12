import React from 'react';
import './NewTask.css';

function NewTask({ data }) {
  const handleAccept = () => {
    // 1. Load employees from localStorage  
    const employees = JSON.parse(localStorage.getItem('employees')) || [];

    // 2. Find the employee that owns this task (depending how you store owner)  
    //    For example, assume you pass employee email or id along with task or you know current user.
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const email = loggedInUser?.data?.email;

    const updatedEmployees = employees.map(emp => {
      if (emp.email === email) {
        // update tasks for this employee
        const updatedTasks = emp.tasks.map(task => {
          if (task.taskTitle === data.taskTitle && task.taskDate === data.taskDate) {
            return {
              ...task,
              newTask: false,
              active: true,
              completed: false,
              failed: false
            };
          }
          return task;
        });

        // recalculate taskCount
        const taskCount = {
          newTask: updatedTasks.filter(t => t.newTask).length,
          active: updatedTasks.filter(t => t.active).length,
          completed: updatedTasks.filter(t => t.completed).length,
          failed: updatedTasks.filter(t => t.failed).length
        };

        return { ...emp, tasks: updatedTasks, taskCount };
      }
      return emp;
    });

    // 3. Save updated list back to localStorage  
    localStorage.setItem('employees', JSON.stringify(updatedEmployees));

    // 4. Optional: trigger a page reload or state update so UI re-renders  
    window.location.reload();
  };

  return (
    <div className="new-task-container">
      <div className="new-task-card-item green">
        <div className="new-task-card-header">
          <span className="new-task-priority medium">{data.category}</span>
          <span className="new-task-date">{data.taskDate}</span>
        </div>

        <div className="new-task-card-body">
          <h3 className="new-task-title">{data.taskTitle}</h3>
          <p className="new-task-description">{data.taskDescription}</p>

          <div className="new-task-action">
            <button className="btn-accept" onClick={handleAccept}>
              Accept Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewTask;
