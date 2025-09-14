import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Trash2, Apple, Camera, Gamepad2 } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Heartattack Data Analysis",
      description: "Comprehensive analysis of Kaggle dataset to identify key factors causing heart attacks. Utilized advanced visualization techniques including heatmaps, geospatial mapping, and statistical analysis.",
      technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
      icon: Heart,
      gradient: "from-red-500 to-pink-500"
    },
    {
      title: "Personalized Diet Plan Recommender",
      description: "Intelligent system that recommends weekly diet plans based on BMI calculations. Supports vegetarian, non-vegetarian, and vegan dietary preferences with nutritional optimization.",
      technologies: ["Python", "Machine Learning", "Flask", "Scikit-learn"],
      icon: Apple,
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "E-commerce Floral Shop Website",
      description: "Full-stack e-commerce platform designed for a floral shop. Features include product catalog, shopping cart functionality, price display, and integrated contact system.",
      technologies: ["HTML/CSS", "JavaScript", "Flask", "Web Development"],
      icon: ShoppingCart,
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      title: "Waste Segregation Dustbin",
      description: "IoT-based automated waste segregation system using Arduino Nano microcontroller. Integrates water sensors and infrared sensors for intelligent waste classification.",
      technologies: ["Arduino", "IoT", "C++", "Sensors", "Hardware"],
      icon: Trash2,
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "ML Fruit Identification Model",
      description: "Computer vision model that classifies fruits from images using Decision Tree algorithm. Achieved high accuracy in fruit recognition with optimized feature extraction.",
      technologies: ["Python", "Machine Learning", "Decision Tree", "OpenCV"],
      icon: Apple,
      gradient: "from-orange-500 to-yellow-500"
    },
    {
      title: "Image Generation using Imagen 3.0 API",
      description: "Advanced image generation system leveraging Google's Imagen 3.0 API. Currently developing research paper on novel applications and improvements in image synthesis.",
      technologies: ["Python", "API Integration", "Image Processing", "Research"],
      icon: Camera,
      gradient: "from-teal-500 to-blue-500"
    },
    {
      title: "Memory Game Visualization",
      description: "Interactive memory game with elegant GUI built using JavaFX. Features intuitive user interface, score tracking, and progressive difficulty levels.",
      technologies: ["Java", "JavaFX", "UI/UX Design", "Game Development"],
      icon: Gamepad2,
      gradient: "from-violet-500 to-purple-500"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-soft">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcasing my journey in AI/ML engineering through innovative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <Card
                key={project.title}
                className="bg-gradient-card shadow-card border-0 card-hover animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${project.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl text-primary group-hover:text-primary/80 transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-foreground/80 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => window.open("https://github.com/srihithachayanam", "_blank")}
          >
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;