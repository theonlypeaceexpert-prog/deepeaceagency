import { ClipboardCheck, Target, Palette, Rocket } from "lucide-react";

const steps = [
  { icon: ClipboardCheck, step: "STEP 1", title: "Audit", description: "We analyze your brand, competitors, and market to identify growth opportunities." },
  { icon: Target, step: "STEP 2", title: "Strategy", description: "A custom growth roadmap tailored to your goals, audience, and budget." },
  { icon: Palette, step: "STEP 3", title: "Design", description: "Pixel-perfect designs and experiences that delight users and drive conversions." },
  { icon: Rocket, step: "STEP 4", title: "Launch", description: "We launch, optimize, and scale — turning your investment into measurable results." },
];

const ProcessSection = () => {
  return (
    <section id="process" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex px-4 py-1.5 bg-badge text-badge-foreground rounded-full text-sm font-medium mb-4">
            OUR PROCESS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">From Audit to Launch</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A proven 4-step process that ensures every project delivers maximum impact.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div key={s.title} className="text-center">
              <div className="w-14 h-14 border border-border rounded-2xl flex items-center justify-center mx-auto mb-4">
                <s.icon className="w-6 h-6 text-foreground" />
              </div>
              <span className="text-xs font-semibold text-primary tracking-wider">{s.step}</span>
              <h3 className="text-lg font-semibold text-foreground mt-1">{s.title}</h3>
              <p className="text-muted-foreground text-sm mt-2">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
