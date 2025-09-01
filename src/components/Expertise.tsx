import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Expertise = () => {
  const expertiseAreas = [
    {
      title: "SoC RTL Development",
      description: "Full-chip RTL coding, IP integration, and glue logic design.",
      icon: "💻"
    },
    {
      title: "High-Speed Interface Design",
      description: "PCIe, NVLink, DDR4/5, and HBM controllers.",
      icon: "⚡"
    },
    {
      title: "Low-Power Design Techniques",
      description: "UPF-based flows for power optimization and sign-off.",
      icon: "🔋"
    },
    {
      title: "Clocking & Reset Architecture",
      description: "Multi-clock domain handling, CDC/RDC verification.",
      icon: "⏱️"
    },
    {
      title: "Design-for-Test (DFT) Integration",
      description: "Scan, MBIST, and ATPG architecture planning.",
      icon: "🧪"
    },
    {
      title: "Synthesis & Timing Closure",
      description: "Complete front-end flow using Synopsys and Cadence tools.",
      icon: "📐"
    }
  ];

  return (
    <section id="expertise" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Areas of Our <span className="text-primary">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
            Our RTL engineers bring the expertise to manage complex designs end-to-end — from high-speed interface integration and low-power implementations to verification, prototyping, and compliance with safety-critical standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => (
            <Card
              key={index}
              className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground mb-4">
                  {area.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {area.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;