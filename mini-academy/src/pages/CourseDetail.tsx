import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { coursesData } from "@/data/courses";
import { Course, Lesson } from "@/types/course";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, CheckCircle2, BookOpen, LogOut, UserCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useCourseProgress } from "@/hooks/useCourseProgress";
import { useAuth } from "@/contexts/AuthContext";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { getCourseProgress, updateCourseProgress } = useCourseProgress();
  const { user, isAuthenticated, logout } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);

  useEffect(() => {
    const foundCourse = coursesData.find((c) => c.id === Number(id));
    if (foundCourse) {
      // Merge with saved progress if available
      const savedProgress = getCourseProgress(foundCourse.id);
      const courseWithProgress = savedProgress ? { ...foundCourse, ...savedProgress } : foundCourse;
      setCourse({ ...courseWithProgress });
    }
  }, [id, getCourseProgress]);

  const calculateProgress = (lessons: Lesson[]) => {
    const completed = lessons.filter((l) => l.completed).length;
    return Math.round((completed / lessons.length) * 100);
  };

  const toggleLesson = (lessonId: number) => {
    if (!course) return;

    const updatedLessons = course.lessons.map((lesson) =>
      lesson.id === lessonId
        ? { ...lesson, completed: !lesson.completed }
        : lesson
    );

    const newProgress = calculateProgress(updatedLessons);
    const allCompleted = updatedLessons.every((l) => l.completed);

    const updatedCourse = {
      ...course,
      lessons: updatedLessons,
      progress: newProgress,
      completed: allCompleted,
    };

    setCourse(updatedCourse);
    updateCourseProgress(course.id, updatedCourse);

    if (allCompleted) {
      toast({
        title: "Course Completed! 🎉",
        description: "Congratulations on finishing this course!",
      });
    }
  };

  const markCourseComplete = () => {
    if (!course) return;

    const updatedLessons = course.lessons.map((lesson) => ({
      ...lesson,
      completed: true,
    }));

    const updatedCourse = {
      ...course,
      lessons: updatedLessons,
      progress: 100,
      completed: true,
    };

    setCourse(updatedCourse);
    updateCourseProgress(course.id, updatedCourse);

    toast({
      title: "Course Marked Complete! 🎉",
      description: "You've successfully completed this course!",
    });
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Course not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <Button
              onClick={() => navigate("/")}
              className="hover:bg-accent bg-transparent border-none"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Courses
            </Button>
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
          
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-primary-foreground" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  {course.title}
                </h1>
              </div>
              <p className="mt-2 text-muted-foreground text-lg">{course.description}</p>
              <div className="flex gap-6 mt-4 text-sm">
                <span className="text-muted-foreground">
                  Instructor: <span className="text-foreground font-medium">{course.instructor}</span>
                </span>
                <span className="text-muted-foreground">
                  Duration: <span className="text-foreground font-medium">{course.duration}</span>
                </span>
              </div>
            </div>
            
            {course.completed && (
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                <CheckCircle2 className="h-6 w-6" />
                <span className="font-semibold">Completed</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 mb-8 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">Course Progress</h2>
              <span className="text-2xl font-bold text-foreground">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-4 mb-6" />
            
            {!course.completed && (
              <Button 
                onClick={markCourseComplete}
                className="w-full transition-all duration-300 hover:scale-105 bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg hover:shadow-primary/50 h-11 px-8"
              >
                Mark Course as Completed
              </Button>
            )}
          </Card>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground mb-6">Lessons</h2>
            
            {course.lessons.map((lesson) => (
              <Card
                key={lesson.id}
                className={`p-5 transition-all duration-300 hover:shadow-md hover:scale-[1.02] border-2 ${
                  lesson.completed 
                    ? "bg-primary/5 border-primary/20" 
                    : "bg-card/50 backdrop-blur-sm hover:border-primary/30"
                }`}
              >
                <div className="flex items-center gap-4">
                  <Checkbox
                    id={`lesson-${lesson.id}`}
                    checked={lesson.completed}
                    onCheckedChange={() => toggleLesson(lesson.id)}
                    className="h-5 w-5"
                  />
                  
                  <div className="flex-grow">
                    <label
                      htmlFor={`lesson-${lesson.id}`}
                      className={`text-lg font-medium cursor-pointer ${
                        lesson.completed
                          ? "text-muted-foreground line-through"
                          : "text-foreground"
                      }`}
                    >
                      {lesson.title}
                    </label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Duration: {lesson.duration}
                    </p>
                  </div>

                  {lesson.completed && (
                    <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CourseDetail;
