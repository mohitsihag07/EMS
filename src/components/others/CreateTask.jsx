import React, { useState } from 'react';
import './CreateTask.css';

const CreateTask = () => {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskDate, setTaskDate] = useState('');
  const [assignTo, setAssignTo] = useState('');
  const [category, setCategory] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();

    // new task object
    const newTask = {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      completed: false,
      failed: false
    };

    // get employees from localStorage
    const data = JSON.parse(localStorage.getItem('employees')) || [];

    // find and update the matching employee
    let found = false;
    data.forEach((elem) => {
      if (elem.name.toLowerCase() === assignTo.toLowerCase()) {
        elem.tasks.push(newTask);
        elem.taskCount.newTask += 1; // optional: keep count accurate
        found = true;
      }
    });

    if (!found) {
      alert('Employee not found! Please enter a valid employee name.');
      return;
    }

    // save updated employees back to localStorage
    localStorage.setItem('employees', JSON.stringify(data));

    // Then if using context, call:
    
    // reset form
    setTaskTitle('');
    setTaskDescription('');
    setTaskDate('');
    setAssignTo('');
    setCategory('');
    
    alert('✅ Task created and assigned successfully!');
    authData.setEmployees(data);
  };

  return (
    <div>
      <div className="dashboard-box">
        <form onSubmit={submitHandler} className="task-form">
          <div className="form-left">
            <div className="form-group">
              <h3>Task Title</h3>
              <input
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                type="text"
                placeholder="Make a UI design"
                required
              />
            </div>

            <div className="form-group">
              <h3>Date</h3>
              <input
                value={taskDate}
                onChange={(e) => setTaskDate(e.target.value)}
                type="date"
                required
              />
            </div>

            <div className="form-group">
              <h3>Assign to</h3>
              <input
                value={assignTo}
                onChange={(e) => setAssignTo(e.target.value)}
                type="text"
                placeholder="Employee name"
                required
              />
            </div>

            <div className="form-group">
              <h3>Category</h3>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                type="text"
                placeholder="Design, dev, etc"
                required
              />
            </div>
          </div>

          <div className="form-right">
            <h3>Description</h3>
            <textarea
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              placeholder="Write task details..."
              required
            ></textarea>

            <button type="submit" className="create-btn">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
