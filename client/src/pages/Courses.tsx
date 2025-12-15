import { Layout } from "@/components/Layout";
import { courses } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Courses() {
  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">My Courses</h1>
            <p className="text-muted-foreground mt-1">Manage your subjects and syllabus.</p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Add Course
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-all duration-300 group cursor-pointer border-transparent hover:border-border">
              <CardHeader className="pb-2">
                <div className={`w-12 h-12 rounded-lg ${course.color} bg-opacity-10 mb-4 flex items-center justify-center`}>
                  <div className={`w-3 h-3 rounded-full ${course.color.replace('bg-', 'bg-')}`} /> 
                  {/* Using a simple colored dot as placeholder icon */}
                </div>
                <CardTitle className="text-xl">{course.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>{course.topics} topics</span>
                  <span>{course.progress}% complete</span>
                </div>
                <Progress value={course.progress} className="h-2" />
              </CardContent>
            </Card>
          ))}
          
          <Card className="border-dashed border-2 flex items-center justify-center p-8 hover:bg-sidebar/50 transition-colors cursor-pointer text-muted-foreground hover:text-foreground">
             <div className="flex flex-col items-center gap-2">
               <Plus className="w-8 h-8" />
               <span className="font-medium">Add New Course</span>
             </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
