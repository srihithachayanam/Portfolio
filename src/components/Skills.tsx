import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Brain, Globe, Palette } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: ["C", "C++", "Python", "HTML/CSS", "JavaScript"],
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "ML & Data Science",
      icon: Brain,
      skills: ["Scikit-learn", "PyTorch", "Pandas", "Matplotlib", "Jupyter Notebook", "Random Forest", "Decision Tree"],
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Web & Development Tools",
      icon: Globe,
      skills: ["Flask", "Git", "GitHub", "Docker", "Docker Hub", "Jira", "Arduino", "JavaFX"],
      color: "from-green-500 to-green-600"
    },
    {
      title: "Design & Visualization",
      icon: Palette,
      skills: ["Data Visualization", "UI/UX Design", "Heatmaps", "Geospatial Mapping", "Matplotlib", "Seaborn"],
      color: "from-pink-500 to-pink-600"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Technical Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for AI/ML engineering and development
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card
                key={category.title}
                className="bg-gradient-card shadow-card border-0 card-hover animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`mx-auto w-16 h-16 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center mb-4`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-primary">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill}
                        className="bg-muted/50 rounded-lg px-3 py-2 text-sm font-medium text-center hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Skill Proficiency Bars */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-center mb-8 text-primary">Proficiency Overview</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { skill: "Python", level: 90 },
              { skill: "Machine Learning", level: 85 },
              { skill: "Web Development", level: 80 },
              { skill: "Data Analysis", level: 88 },
              { skill: "Version Control (Git)", level: 82 },
              { skill: "Problem Solving", level: 92 }
            ].map((item) => (
              <div key={item.skill} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">{item.skill}</span>
                  <span className="text-sm text-muted-foreground">{item.level}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-primary-light h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;