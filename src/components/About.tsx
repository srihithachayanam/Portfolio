import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Briefcase, BookOpen } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-soft">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">About Me</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover my journey in AI and Machine Learning
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className="space-y-6">
            <Card className="bg-gradient-card shadow-card border-0">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-primary">My Story</h3>
                <p className="text-foreground/80 leading-relaxed mb-4">
                  I am a passionate third-year B.Tech student at RV University, specializing in AI and Machine Learning. 
                  With a strong foundation in web development, databases, and agile methodologies, I am driven by a 
                  passion for solving real-world problems through AI/ML engineering.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  I am also an active participant in various ideathons and am currently working on a research paper 
                  for my image generation project. My goal is to leverage cutting-edge technology to create meaningful 
                  solutions that make a positive impact on society.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Education & Highlights */}
          <div className="space-y-6">
            <Card className="bg-gradient-card shadow-card border-0 card-hover">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-semibold text-primary">Education</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-lg">B.Tech (Honors) in AI and Machine Learning</h4>
                    <p className="text-muted-foreground">Minor in Business Administration</p>
                    <p className="text-sm text-muted-foreground">RV University • 2023-2027</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card border-0 card-hover">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Briefcase className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-semibold text-primary">Experience</h3>
                </div>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Active participant in ideathons and hackathons
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Research work on image generation projects
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Hands-on experience with ML model development
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card border-0 card-hover">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-semibold text-primary">Research Interests</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Computer Vision", "Natural Language Processing", "Deep Learning", "Data Analysis", "Web Development"].map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;