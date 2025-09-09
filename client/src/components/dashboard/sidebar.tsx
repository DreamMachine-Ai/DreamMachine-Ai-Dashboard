import { Home, Film, PlayCircle, Palette, Download } from "lucide-react";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "storyboard", label: "Storyboard Generator", icon: Film },
  { id: "animation", label: "Animation Preview", icon: PlayCircle },
  { id: "templates", label: "Templates", icon: Palette },
  { id: "export", label: "Export Center", icon: Download },
];

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="w-64 bg-card border-r border-border flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Film className="text-white text-lg" />
          </div>
          <div>
            <h1 className="font-manrope font-bold text-xl text-primary">DreamMachine</h1>
            <p className="text-muted-foreground text-sm">AI Storyboard Studio</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const isActive = activeSection === item.id;
          const Icon = item.icon;
          
          return (
            <div
              key={item.id}
              className={`rounded-lg p-3 cursor-pointer transition-colors ${
                isActive 
                  ? 'sidebar-active' 
                  : 'hover:bg-secondary/50'
              }`}
              onClick={() => onSectionChange(item.id)}
              data-testid={`nav-${item.id}`}
            >
              <div className="flex items-center space-x-3">
                <Icon 
                  className={`h-5 w-5 ${
                    isActive 
                      ? 'text-primary' 
                      : 'text-muted-foreground'
                  }`} 
                />
                <span 
                  className={`font-manrope font-medium ${
                    isActive 
                      ? 'text-foreground' 
                      : 'text-muted-foreground'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </div>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
            <span className="font-manrope font-bold text-white">JD</span>
          </div>
          <div>
            <p className="font-manrope font-medium" data-testid="text-username">John Doe</p>
            <p className="text-sm text-muted-foreground">Pro Plan</p>
          </div>
        </div>
      </div>
    </div>
  );
}
