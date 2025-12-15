import { Layout } from "@/components/Layout";
import { testScores, courses, topics } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Cell } from "recharts";

export default function Analytics() {
  // Process data for charts
  const sortedScores = [...testScores].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const chartData = sortedScores.map(s => ({
    date: new Date(s.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    score: (s.score / s.totalMarks) * 100,
    course: courses.find(c => c.id === s.courseId)?.title
  }));

  const proficiencyData = topics.map(t => ({
    name: t.title,
    value: t.proficiency,
    course: courses.find(c => c.id === t.courseId)?.title
  })).sort((a, b) => b.value - a.value).slice(0, 10);

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Visualize your progress and identify areas for improvement.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="col-span-1 lg:col-span-2 shadow-sm">
            <CardHeader>
              <CardTitle>Test Score Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="date" 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      domain={[0, 100]}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3} 
                      activeDot={{ r: 6, fill: "hsl(var(--primary))" }} 
                      dot={{ r: 4, fill: "hsl(var(--background))", strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Top Topic Proficiency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={proficiencyData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="hsl(var(--border))" />
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      width={100}
                      tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip 
                       cursor={{ fill: 'hsl(var(--sidebar))' }}
                       contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                      {proficiencyData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={`hsl(176, ${60 - (index * 5)}%, ${35 + (index * 5)}%)`} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
           <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Study Distribution</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-[300px]">
               <div className="text-center space-y-2">
                 <div className="relative w-48 h-48 mx-auto rounded-full border-[16px] border-primary/20 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-[16px] border-primary border-t-transparent rotate-45" />
                    <div className="text-center">
                      <span className="block text-3xl font-bold">75%</span>
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">Math focus</span>
                    </div>
                 </div>
                 <p className="text-sm text-muted-foreground mt-4">You spend most of your time on Mathematics.</p>
               </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </Layout>
  );
}
