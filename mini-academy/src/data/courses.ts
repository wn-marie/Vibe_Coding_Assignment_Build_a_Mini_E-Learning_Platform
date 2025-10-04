import { Course } from "@/types/course";

export const coursesData: Course[] = [
  {
    id: 1,
    title: "Introduction to Web Development",
    description: "Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites.",
    instructor: "Sarah Johnson",
    duration: "8 weeks",
    completed: false,
    progress: 0,
    lessons: [
      { id: 1, title: "HTML Basics", duration: "45 min", completed: false },
      { id: 2, title: "CSS Fundamentals", duration: "60 min", completed: false },
      { id: 3, title: "JavaScript Introduction", duration: "90 min", completed: false },
      { id: 4, title: "Responsive Design", duration: "75 min", completed: false },
    ],
  },
  {
    id: 2,
    title: "React for Beginners",
    description: "Master React.js and build interactive user interfaces with components and hooks.",
    instructor: "Michael Chen",
    duration: "6 weeks",
    completed: false,
    progress: 0,
    lessons: [
      { id: 1, title: "React Fundamentals", duration: "50 min", completed: false },
      { id: 2, title: "Components & Props", duration: "55 min", completed: false },
      { id: 3, title: "State & Hooks", duration: "70 min", completed: false },
      { id: 4, title: "React Router", duration: "45 min", completed: false },
    ],
  },
  {
    id: 3,
    title: "Advanced TypeScript",
    description: "Deep dive into TypeScript features and best practices for large-scale applications.",
    instructor: "Emily Rodriguez",
    duration: "10 weeks",
    completed: false,
    progress: 0,
    lessons: [
      { id: 1, title: "TypeScript Basics", duration: "40 min", completed: false },
      { id: 2, title: "Advanced Types", duration: "65 min", completed: false },
      { id: 3, title: "Generics & Utility Types", duration: "80 min", completed: false },
      { id: 4, title: "TypeScript with React", duration: "60 min", completed: false },
    ],
  },
];
