import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import profilePhoto from "@/assets/srihitha-profile.jpg";

const Hero = () => {
  const scrollToNext = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen bg-gradient-hero flex items-center justify-center relative overflow-hidden">
      {/* Floating shapes for decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary-light/20 rounded-full animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-primary/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-primary-light/30 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-hover ring-4 ring-primary-light/50">
                <img
                  src={profilePhoto}
                  alt="Srihitha Chayanam - AI/ML Engineering Student"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center shadow-card">
                <span className="text-primary-foreground font-bold">AI/ML</span>
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            <div className="space-y-2">
              <h1 className="text-5xl lg:text-6xl font-bold text-primary-foreground drop-shadow-lg animate-fade-in">
                Srihitha Chayanam
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground animate-fade-in" style={{ animationDelay: '0.2s' }}>
                AI/ML Engineering Student
              </p>
            </div>
            
            <p className="text-lg text-foreground/80 max-w-2xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
              Passionate third-year B.Tech student at RV University, driven by the endless possibilities 
              of AI and Machine Learning to solve real-world problems and create innovative solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-soft"
                onClick={() => scrollToNext()}
              >
                Explore My Work
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => {
                  const contactSection = document.querySelector("#contact");
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Button
          variant="ghost"
          size="icon"
          onClick={scrollToNext}
          className="rounded-full hover:bg-primary-light/20"
        >
          <ChevronDown className="h-6 w-6 text-primary" />
        </Button>
      </div>
    </section>
  );
};

export default Hero;