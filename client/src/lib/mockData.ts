import { LucideIcon, BookOpen, LayoutDashboard, BarChart2, Calendar, CheckCircle2 } from "lucide-react";

export interface Topic {
  id: string;
  title: string;
  courseId: string;
  proficiency: number; // 0-100
  lastReviewed: string;
  nextReview: string;
  status: "due" | "upcoming" | "mastered";
}

export interface Course {
  id: string;
  title: string;
  color: string;
  progress: number;
  topics: number;
}

export interface TestScore {
  id: string;
  courseId: string;
  date: string;
  score: number; // Percentage
  totalMarks: number;
}

export const courses: Course[] = [
  { id: "c1", title: "Mathematics", color: "bg-chart-1", progress: 75, topics: 12 },
  { id: "c2", title: "Physics", color: "bg-chart-2", progress: 45, topics: 8 },
  { id: "c3", title: "Chemistry", color: "bg-chart-3", progress: 60, topics: 10 },
  { id: "c4", title: "History", color: "bg-chart-4", progress: 85, topics: 15 },
  { id: "c5", title: "English Literature", color: "bg-chart-5", progress: 30, topics: 20 },
];

export const topics: Topic[] = [
  { id: "t1", courseId: "c1", title: "Calculus: Differentiation", proficiency: 80, lastReviewed: "2023-10-25", nextReview: "2023-10-28", status: "upcoming" },
  { id: "t2", courseId: "c1", title: "Calculus: Integration", proficiency: 60, lastReviewed: "2023-10-20", nextReview: "2023-10-26", status: "due" },
  { id: "t3", courseId: "c2", title: "Newton's Laws", proficiency: 90, lastReviewed: "2023-10-24", nextReview: "2023-11-01", status: "mastered" },
  { id: "t4", courseId: "c2", title: "Thermodynamics", proficiency: 40, lastReviewed: "2023-10-15", nextReview: "2023-10-26", status: "due" },
  { id: "t5", courseId: "c3", title: "Organic Chemistry: Alkanes", proficiency: 50, lastReviewed: "2023-10-22", nextReview: "2023-10-26", status: "due" },
  { id: "t6", courseId: "c4", title: "World War II: Causes", proficiency: 95, lastReviewed: "2023-10-25", nextReview: "2023-11-10", status: "mastered" },
  { id: "t7", courseId: "c5", title: "Shakespeare: Hamlet Themes", proficiency: 20, lastReviewed: "2023-10-10", nextReview: "2023-10-26", status: "due" },
];

export const testScores: TestScore[] = [
  { id: "s1", courseId: "c1", date: "2023-09-15", score: 65, totalMarks: 100 },
  { id: "s2", courseId: "c1", date: "2023-10-01", score: 72, totalMarks: 100 },
  { id: "s3", courseId: "c1", date: "2023-10-15", score: 85, totalMarks: 100 },
  { id: "s4", courseId: "c2", date: "2023-09-20", score: 55, totalMarks: 50 },
  { id: "s5", courseId: "c2", date: "2023-10-10", score: 68, totalMarks: 50 },
  { id: "s6", courseId: "c3", date: "2023-10-05", score: 60, totalMarks: 80 },
];
