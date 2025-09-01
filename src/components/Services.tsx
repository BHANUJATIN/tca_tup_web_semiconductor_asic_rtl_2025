import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Services = () => {
  const contractServices = [
    "RTL Design & Microarchitecture – Verilog/SystemVerilog, VHDL for ASIC and FPGA designs.",
    "High-Speed Interface Development – AXI, AMBA, PCIe, DDR4/5, HBM controllers.",
    "Low-Power Design Implementation – UPF flows, clock gating, and multi-voltage optimization.",
    "CDC & RDC Verification – Robust multi-clock domain checks for timing safety.",
    "Synthesis & Design Sign-off – Using industry-leading tools for timing closure and LEC."
  ];

  const endToEndServices = [
    "IP and Subsystem Development – Custom controllers, logic blocks, and encryption units.",
    "SoC Integration & ECO Handling – Top-level assembly with ECO implementation and validation.",
    "DFT Planning & Integration – Scan, MBIST, and ATPG methodologies for test coverage.",
    "Verification & Simulation – UVM environments, regression automation, and coverage closure.",
    "Sign-off & Tapeout Support – Timing, power, and DRC compliance for first-time-right silicon."
  ];


  return (
    <section id="services" className="py-20 tech-grid">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What <span className="text-primary">We Do</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive RTL engineering services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contract Engineers */}
          <Card className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover animate-slide-up">
            <CardHeader>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <Badge variant="secondary" className="bg-primary/20 text-primary">
                  On-Demand
                </Badge>
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                On-Demand ASIC/RTL Engineers
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                Flexible engagement models with expert ASIC/RTL engineers who integrate seamlessly into your team and workflows for faster design execution.
                Our capabilities include:

              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {contractServices.map((service, index) => (
                  <li key={index} className="text-muted-foreground leading-relaxed flex items-start">
                    <span className="text-primary mr-3 mt-1 text-lg">•</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* End-to-End Services */}
          <Card className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <CardHeader>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <Badge variant="secondary" className="bg-primary/20 text-primary">
                  Full-Cycle
                </Badge>
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                End-to-End ASIC Design Services
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                Comprehensive solutions for the entire ASIC design lifecycle, tailored for advanced performance and reliability requirements.
                We provide:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {endToEndServices.map((service, index) => (
                  <li key={index} className="text-muted-foreground leading-relaxed flex items-start">
                    <span className="text-primary mr-3 mt-1 text-lg">•</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Services;