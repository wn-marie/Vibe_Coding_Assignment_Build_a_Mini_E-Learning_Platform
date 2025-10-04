import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { coursesData } from "@/data/courses";
import { Course } from "@/types/course";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BookOpen, Clock, User, LogOut, UserCircle } from "lucide-react";
import { useCourseProgress } from "@/hooks/useCourseProgress";
import { useAuth } from "@/contexts/AuthContext";

const Courses = () => {
  const navigate = useNavigate();
  const { getCourseProgress } = useCourseProgress();
  const { user, isAuthenticated, logout } = useAuth();
  const [courses, setCourses] = useState<Course[]>(coursesData);

  useEffect(() => {
    // Merge saved progress with course data
    const coursesWithProgress = coursesData.map(course => {
      const savedProgress = getCourseProgress(course.id);
      return savedProgress ? { ...course, ...savedProgress } : course;
    });
    setCourses(coursesWithProgress);
  }, [getCourseProgress]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Mini Academy
                </h1>
                <p className="text-sm text-muted-foreground">Learn at your own pace</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {isAuthenticated && user ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <UserCircle className="h-4 w-4 text-primary" />
                    <span className="text-foreground font-medium">{user.name}</span>
                  </div>
                  <Button
                    onClick={logout}
                    className="hover:bg-accent bg-transparent border-none"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => navigate('/auth')}
                  className="hover:bg-accent bg-transparent border-none"
                >
                  <UserCircle className="h-4 w-4 mr-2" />
                  Login
                </Button>
              )}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Available Courses</h2>
          <p className="text-muted-foreground">Choose a course to start your learning journey</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card 
              key={course.id} 
              className="p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer bg-card/50 backdrop-blur-sm border-2 hover:border-primary/50"
              onClick={() => navigate(`/course/${course.id}`)}
            >
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
                    Course {course.id}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
                    {course.title}
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-6 flex-grow line-clamp-3">
                  {course.description}
                </p>
                
                <div className="space-y-3 border-t border-border pt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Instructor:</span>
                    <span className="text-foreground font-medium ml-auto">{course.instructor}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="text-foreground font-medium ml-auto">{course.duration}</span>
                  </div>

                  <div className="pt-2">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="text-foreground font-medium">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>

                  <Button 
                    className="w-full mt-4 transition-all duration-300 hover:scale-105 bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg hover:shadow-primary/50"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/course/${course.id}`);
                    }}
                  >
                    {course.progress > 0 ? "Continue Learning" : "Start Course"}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Courses;
