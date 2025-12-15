import { Layout } from "@/components/Layout";
import { courses, topics } from "@/lib/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function TopicTracker() {
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const filteredTopics = topics.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchesCourse = selectedCourse ? t.courseId === selectedCourse : true;
    return matchesSearch && matchesCourse;
  });

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Topic Proficiency</h1>
          <p className="text-muted-foreground mt-1">Track your understanding of each topic.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border shadow-sm">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search topics..." 
              className="pl-9 bg-secondary/50 border-transparent focus:bg-white transition-colors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <Badge 
              variant={selectedCourse === null ? "default" : "outline"} 
              className="cursor-pointer whitespace-nowrap"
              onClick={() => setSelectedCourse(null)}
            >
              All Courses
            </Badge>
            {courses.map(c => (
              <Badge 
                key={c.id} 
                variant={selectedCourse === c.id ? "default" : "outline"}
                className={cn(
                  "cursor-pointer whitespace-nowrap",
                  selectedCourse === c.id ? "" : "hover:bg-secondary"
                )}
                onClick={() => setSelectedCourse(c.id)}
              >
                {c.title}
              </Badge>
            ))}
          </div>
        </div>

        {/* Topics List */}
        <div className="space-y-4">
          {filteredTopics.map((topic) => {
            const course = courses.find(c => c.id === topic.courseId);
            return (
              <Card key={topic.id} className="transition-all hover:border-primary/50">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary" className="text-xs font-normal">
                          {course?.title}
                        </Badge>
                        {topic.proficiency >= 90 && (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">Mastered</Badge>
                        )}
                      </div>
                      <h3 className="text-lg font-medium">{topic.title}</h3>
                      <p className="text-sm text-muted-foreground">Last reviewed: {topic.lastReviewed}</p>
                    </div>

                    <div className="w-full md:w-64 space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-muted-foreground">Proficiency</span>
                        <span className="font-bold text-primary">{topic.proficiency}%</span>
                      </div>
                      <Slider 
                        defaultValue={[topic.proficiency]} 
                        max={100} 
                        step={5} 
                        className="py-2"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
