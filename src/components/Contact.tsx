import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, Github, MapPin, Heart } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "srihithachayanam003@gmail.com",
      href: "mailto:srihithachayanam003@gmail.com",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-63600-73535",
      href: "tel:+916360073535",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/srihitha-chayanam-092126303",
      href: "https://linkedin.com/in/srihitha-chayanam-092126303",
      color: "from-blue-500 to-indigo-500"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/srihithachayanam",
      href: "https://github.com/srihithachayanam",
      color: "from-gray-700 to-gray-900"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Let's Connect</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to collaborate on innovative AI/ML projects or discuss opportunities? I'd love to hear from you!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {contactMethods.map((method, index) => {
              const IconComponent = method.icon;
              return (
                <Card
                  key={method.label}
                  className="bg-gradient-card shadow-card border-0 card-hover animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${method.color} flex items-center justify-center flex-shrink-0`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-primary mb-1">{method.label}</h3>
                        <a
                          href={method.href}
                          target={method.href.startsWith('http') ? '_blank' : undefined}
                          rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-foreground/80 hover:text-primary transition-colors text-sm break-all"
                        >
                          {method.value}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Call to Action */}
          <Card className="bg-gradient-hero shadow-hover border-0 text-center">
            <CardContent className="p-8">
              <div className="mb-4">
                <MapPin className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-primary-foreground mb-2">
                  Based in Bengaluru, India
                </h3>
                <p className="text-primary-foreground/90">
                  Open to internships, collaborations, and exciting AI/ML opportunities
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  onClick={() => window.open('mailto:srihithachayanam003@gmail.com', '_blank')}
                >
                  <Mail className="h-5 w-5 mr-2" />
                  Send Message
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  onClick={() => window.open('https://linkedin.com/in/srihitha-chayanam-092126303', '_blank')}
                >
                  <Linkedin className="h-5 w-5 mr-2" />
                  Connect on LinkedIn
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            Built with <Heart className="h-4 w-4 text-primary fill-current" /> by Srihitha Chayanam
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            © 2024 Srihitha Chayanam. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;