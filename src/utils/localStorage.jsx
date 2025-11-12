// ===================== Employee & Admin Data =====================
const employees = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "e@e.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 2,
      failed: 0
    },
    tasks: [
      {
        taskTitle: "Design Landing Page",
        taskDescription: "Create a responsive homepage layout for the new product launch.",
        taskDate: "2025-11-10",
        category: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Fix Navigation Bug",
        taskDescription: "Resolve dropdown issue in the navbar for mobile view.",
        taskDate: "2025-11-07",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Create Logo Concepts",
        taskDescription: "Design three new logo options for the marketing campaign.",
        taskDate: "2025-11-11",
        category: "Design",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Submit Weekly Report",
        taskDescription: "Prepare and submit design progress report for review.",
        taskDate: "2025-11-08",
        category: "Reporting",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 2,
    name: "Riya Patel",
    email: "employee2@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 0,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "Database Optimization",
        taskDescription: "Improve query performance on the analytics dashboard.",
        taskDate: "2025-11-10",
        category: "Backend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "API Integration",
        taskDescription: "Integrate payment gateway API with existing backend.",
        taskDate: "2025-11-09",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Fix Authentication Bug",
        taskDescription: "Resolve login redirect issue for mobile users.",
        taskDate: "2025-11-06",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        taskTitle: "Code Review",
        taskDescription: "Review pull requests from the frontend team.",
        taskDate: "2025-11-10",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Deploy to Staging",
        taskDescription: "Push latest build to staging environment.",
        taskDate: "2025-11-09",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 3,
    name: "Vihaan Mehta",
    email: "employee3@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        taskTitle: "Write Blog Post",
        taskDescription: "Create SEO-friendly blog post about our latest feature.",
        taskDate: "2025-11-08",
        category: "Content",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Social Media Plan",
        taskDescription: "Draft next week's Instagram and LinkedIn content strategy.",
        taskDate: "2025-11-11",
        category: "Marketing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Email Campaign Setup",
        taskDescription: "Set up automated email drip campaign for new leads.",
        taskDate: "2025-11-12",
        category: "Marketing",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 4,
    name: "Ananya Iyer",
    email: "employee4@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "Frontend Testing",
        taskDescription: "Perform UI testing for cross-browser compatibility.",
        taskDate: "2025-11-10",
        category: "Testing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Bug Fix: Dashboard Filters",
        taskDescription: "Fix issue with filtering data on user dashboard.",
        taskDate: "2025-11-07",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Accessibility Improvements",
        taskDescription: "Enhance contrast and keyboard navigation on main UI.",
        taskDate: "2025-11-09",
        category: "UI/UX",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        taskTitle: "Dark Mode Support",
        taskDescription: "Implement dark mode theme for all major pages.",
        taskDate: "2025-11-13",
        category: "Development",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 5,
    name: "Ishaan Gupta",
    email: "employee5@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 2,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "Team Meeting",
        taskDescription: "Host weekly sync meeting to discuss project progress.",
        taskDate: "2025-11-10",
        category: "Management",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Prepare Presentation",
        taskDescription: "Create slides for upcoming client presentation.",
        taskDate: "2025-11-09",
        category: "Management",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Team Feedback",
        taskDescription: "Collect performance feedback from team members.",
        taskDate: "2025-11-11",
        category: "HR",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Budget Planning",
        taskDescription: "Estimate next quarter’s project and marketing expenses.",
        taskDate: "2025-11-13",
        category: "Finance",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Missed Deadline Follow-up",
        taskDescription: "Check with developers who missed last sprint deadline.",
        taskDate: "2025-11-07",
        category: "Management",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
];

// ========== Utility Functions ==========

export const setLocalStorage = () => {
  if (!localStorage.getItem("employees")) {
    localStorage.setItem("employees", JSON.stringify(employees));
  }
  if (!localStorage.getItem("admin")) {
    localStorage.setItem("admin", JSON.stringify(admin));
  }
};

export const getLocalStorage = () => {
  const storedEmployees = JSON.parse(localStorage.getItem("employees")) || [];
  const storedAdmin = JSON.parse(localStorage.getItem("admin")) || [];
  return { employees: storedEmployees, admin: storedAdmin };
};

export const clearLocalStorage = () => {
  localStorage.removeItem("employees");
  localStorage.removeItem("admin");
};
