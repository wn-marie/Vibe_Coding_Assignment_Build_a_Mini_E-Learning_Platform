import { useState, useEffect } from 'react';
import { Course } from '@/types/course';

const STORAGE_KEY = 'mini-academy-course-progress';

export const useCourseProgress = () => {
  const [courses, setCourses] = useState<Course[]>([]);

  // Load progress from localStorage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem(STORAGE_KEY);
    if (savedProgress) {
      try {
        const parsedProgress = JSON.parse(savedProgress);
        setCourses(parsedProgress);
      } catch (error) {
        console.error('Error parsing saved progress:', error);
      }
    }
  }, []);

  // Save progress to localStorage whenever courses change
  useEffect(() => {
    if (courses.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
    }
  }, [courses]);

  const updateCourseProgress = (courseId: number, updatedCourse: Course) => {
    setCourses(prevCourses => {
      const existingIndex = prevCourses.findIndex(c => c.id === courseId);
      if (existingIndex >= 0) {
        // Update existing course
        const updatedCourses = [...prevCourses];
        updatedCourses[existingIndex] = updatedCourse;
        return updatedCourses;
      } else {
        // Add new course
        return [...prevCourses, updatedCourse];
      }
    });
  };

  const getCourseProgress = (courseId: number): Course | null => {
    return courses.find(c => c.id === courseId) || null;
  };

  const clearAllProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCourses([]);
  };

  return {
    courses,
    updateCourseProgress,
    getCourseProgress,
    clearAllProgress
  };
};
