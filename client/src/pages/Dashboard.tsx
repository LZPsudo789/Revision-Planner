import { Layout } from "@/components/Layout";
import { courses, topics } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Target, TrendingUp, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import generatedImage from '@assets/generated_images/minimalist_abstract_teal_geometric_waves.png';

export default function Dashboard() {
  const dueTopics = topics.filter(t => t.status === "due");
  const upcomingTopics = topics.filter(t => t.status === "upcoming").slice(0, 3);
  
  const totalProficiency = Math.round(topics.reduce((acc, t) => acc + t.proficiency, 0) / topics.length);

  return (
    <Layout>
      <div className="space-y-8">
        <div className="relative rounded-2xl overflow-hidden bg-primary/5 p-8 border border-primary/10">
          <div className="absolute inset-0 opacity-10 mix-blend-multiply" style={{ backgroundImage: `url(${generatedImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="relative z-10">
            <h1 className="text-3xl font-heading font-bold text-foreground">Welcome back, Student</h1>
            <p className="text-muted-foreground mt-1 text-lg">You have <span className="font-semibold text-primary">{dueTopics.length} topics</span> due for review today.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="glass-card">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Average Proficiency</p>
                <h3 className="text-2xl font-bold">{totalProficiency}%</h3>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Study Time (Week)</p>
                <h3 className="text-2xl font-bold">12.5h</h3>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-600">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Topics Mastered</p>
                <h3 className="text-2xl font-bold">{topics.filter(t => t.status === 'mastered').length}</h3>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Due for Review - Main Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-heading font-semibold">Scheduled for Review</h2>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            
            <div className="space-y-4">
              {dueTopics.map((topic) => {
                const course = courses.find(c => c.id === topic.courseId);
                return (
                  <Card key={topic.id} className="hover:shadow-md transition-shadow cursor-pointer group border-l-4 border-l-primary">
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                          {course?.title}
                        </div>
                        <h3 className="text-lg font-medium group-hover:text-primary transition-colors">
                          {topic.title}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Last reviewed: {topic.lastReviewed}
                          </span>
                        </div>
                      </div>
                      <Button size="sm" className="hidden sm:flex">Start Review</Button>
                    </CardContent>
                  </Card>
                );
              })}

              {dueTopics.length === 0 && (
                 <div className="text-center py-12 border border-dashed rounded-lg bg-sidebar/50">
                    <CheckCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                    <h3 className="text-lg font-medium">All Caught Up!</h3>
                    <p className="text-muted-foreground">No reviews due for today. Great job!</p>
                 </div>
              )}
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-heading font-semibold mb-4">Upcoming</h2>
              <div className="space-y-3">
                {upcomingTopics.map((topic) => {
                   const course = courses.find(c => c.id === topic.courseId);
                   return (
                    <Card key={topic.id} className="bg-sidebar/30 border-none shadow-none">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-1">
                           <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                             {course?.title}
                           </span>
                           <span className="text-xs text-muted-foreground">{topic.nextReview}</span>
                        </div>
                        <p className="font-medium text-sm mt-2">{topic.title}</p>
                      </CardContent>
                    </Card>
                   )
                })}
              </div>
            </div>

            <Card className="bg-gradient-to-br from-primary to-teal-800 text-white border-none">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-2">Pro Tip</h3>
                <p className="text-primary-foreground/80 text-sm mb-4">
                  Spaced repetition is most effective when you test yourself actively rather than just re-reading.
                </p>
                <Button variant="secondary" size="sm" className="w-full">Learn More</Button>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </Layout>
  );
}
