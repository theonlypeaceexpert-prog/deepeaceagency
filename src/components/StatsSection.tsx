const stats = [
  { value: "250+", label: "Projects Completed" },
  { value: "$50M+", label: "Revenue Generated" },
  { value: "120+", label: "Happy Clients" },
  { value: "98%", label: "Client Retention" },
];

const StatsSection = () => {
  return (
    <section className="py-20 bg-stats">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
