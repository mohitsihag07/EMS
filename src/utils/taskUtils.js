export const updateTaskStatus = (employeeEmail, taskTitle, newStatus) => {
  const employees = JSON.parse(localStorage.getItem("employees")) || [];

  const updatedEmployees = employees.map((emp) => {
    if (emp.email === employeeEmail) {
      const updatedTasks = emp.tasks.map((task) => {
        if (task.taskTitle === taskTitle) {
          // Reset all flags first
          return {
            ...task,
            active: newStatus === "active",
            newTask: newStatus === "new",
            completed: newStatus === "completed",
            failed: newStatus === "failed",
          };
        }
        return task;
      });

      // Recalculate task counts
      const taskCount = {
        active: updatedTasks.filter((t) => t.active).length,
        newTask: updatedTasks.filter((t) => t.newTask).length,
        completed: updatedTasks.filter((t) => t.completed).length,
        failed: updatedTasks.filter((t) => t.failed).length,
      };

      return { ...emp, tasks: updatedTasks, taskCount };
    }
    return emp;
  });

  localStorage.setItem("employees", JSON.stringify(updatedEmployees));
};
