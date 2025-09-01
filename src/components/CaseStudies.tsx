import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import CaseStudyModal from "./CaseStudyModal";

interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  context: string;
  problem: string;
  solution: string[];
  impact: string[];
  tools: string;
}

const caseStudiesData: CaseStudy[] = [

  {
    id: "13",
    title: "Full-Chip RTL Integration",
    subtitle: "Intel",
    description: "Seamless integration of complex subsystems for high-performance SoC targeting data center applications.",
    context: "Seamless integration of complex subsystems for high-performance SoC targeting data center applications.",
    problem: "Intel faced challenges in integrating multiple IP blocks into a unified SoC while meeting aggressive performance and power goals.",
    solution: [
      "Delivered full-chip RTL integration.",
      "Performed rigorous lint and CDC checks.",
      "Optimized synthesis runs using Synopsys DC and PrimeTime."
    ],
    impact: [
      "Ensured first-time-right integration.",
      "Reduced re-spin risk.",
      "Improved time-to-market for a flagship product line."
    ],
    tools: "Verilog, Synopsys DC, Spyglass, PrimeTime, VCS"
  },
  {
    id: "14",
    title: "Power-Optimized ASIC Design",
    subtitle: "Broadcom",
    description: "Advanced UPF-based low-power design strategy for high-speed networking ASICs.",
    context: "Advanced UPF-based low-power design strategy for high-speed networking ASICs.",
    problem: "Broadcom needed to implement advanced low-power strategies for a networking ASIC without compromising throughput and timing integrity.",
    solution: [
      "Applied UPF-driven flows.",
      "Implemented clock gating.",
      "Performed multi-voltage domain optimization."
    ],
    impact: [
      "Delivered a design that met stringent power budgets.",
      "Maintained top performance without compromise."
    ],
    tools: "UPF, Synopsys PrimeTime PX, DC Compiler, Cadence Innovus"
  },
  {
    id: "15",
    title: "High-Speed Interconnect Design",
    subtitle: "NVIDIA",
    description: "Custom NVLink protocol RTL development for next-generation GPU architectures.",
    context: "Custom NVLink protocol RTL development for next-generation GPU architectures.",
    problem: "NVIDIA needed a low-latency, high-bandwidth interconnect solution to handle massive parallelism in multi-GPU architectures.",
    solution: [
      "Designed and implemented NVLink protocol RTL.",
      "Integrated verification using UVM.",
      "Performed exhaustive timing sign-off."
    ],
    impact: [
      "Enabled reliable, high-speed interconnect across GPUs.",
      "Boosted compute performance for AI workloads."
    ],
    tools: "SystemVerilog, UVM, Synopsys Formality, PrimeTime, VCS"
  },
  {
    id: "16",
    title: "High-Performance Memory Controller",
    subtitle: "Marvell",
    description: "Development of optimized DDR4 controller for next-gen storage solutions.",
    context: "Development of optimized DDR4 controller for next-gen storage solutions.",
    problem: "Marvell’s new storage ASIC required a high-throughput, low-latency memory controller with strict timing and power constraints.",
    solution: [
      "Designed microarchitecture and RTL for a DDR4 controller.",
      "Implemented STA optimization.",
      "Integrated low-power techniques."
    ],
    impact: [
      "Achieved exceptional reliability and performance.",
      "Ensured seamless adoption in high-demand storage systems."
    ],
    tools: "Verilog, Synopsys DC, PrimeTime, Spyglass, UPF"
  }


];

const CaseStudies = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCaseStudyClick = (caseStudy: CaseStudy) => {
    setSelectedCase(caseStudy);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-20 tech-grid">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-primary">Case Studies</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world RTL engineering solutions that delivered measurable results
            for leading semiconductor companies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">


          {caseStudiesData.map((caseStudy, index) => (
            <Card
              key={caseStudy.id}
              className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover group cursor-pointer animate-slide-up flex flex-col h-full"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => handleCaseStudyClick(caseStudy)}
            >
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {caseStudy.title}
                </CardTitle>
                <CardDescription className="text-primary ">
                  {caseStudy.subtitle}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col h-full">
                <p className="text-muted-foreground leading-relaxed flex-1">
                  {caseStudy.description}
                </p>
                <Button
                  variant="outline"
                  className="w-full sm:w-1/2 px-6 py-2 border-primary text-primary 
             hover:bg-primary hover:text-primary-foreground 
             transition-all duration-300 mt-4"
                >
                  Read Full Case Study
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <CaseStudyModal
        caseStudy={selectedCase}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default CaseStudies;