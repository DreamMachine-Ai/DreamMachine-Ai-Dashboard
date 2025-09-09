import { Folder, Image, Bot, Download } from "lucide-react";

const stats = [
  {
    label: "Total Projects",
    value: "24",
    icon: Folder,
    testId: "stat-projects"
  },
  {
    label: "Frames Generated", 
    value: "1,247",
    icon: Image,
    testId: "stat-frames"
  },
  {
    label: "AI Processing",
    value: "Active",
    icon: Bot,
    isActive: true,
    testId: "stat-processing"
  },
  {
    label: "Export Credits",
    value: "156", 
    icon: Download,
    testId: "stat-credits"
  }
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => {
        const Icon = stat.icon;
        
        return (
          <div 
            key={stat.label}
            className="glass-card rounded-xl p-6 hover-lift"
            data-testid={stat.testId}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
                <p className={`font-manrope font-bold text-2xl ${
                  stat.isActive ? 'text-green-400' : ''
                }`}>
                  {stat.value}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                stat.isActive 
                  ? 'bg-green-400/20' 
                  : 'bg-primary/20'
              }`}>
                <Icon className={`${
                  stat.isActive 
                    ? 'text-green-400' 
                    : 'text-primary'
                }`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
