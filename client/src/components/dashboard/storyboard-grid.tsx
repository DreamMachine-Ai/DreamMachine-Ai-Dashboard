import { Button } from "@/components/ui/button";
import { RefreshCw, Edit, Film } from "lucide-react";

interface StoryboardGridProps {
  selectedFrame: number;
  onFrameSelect: (frame: number) => void;
}

const storyboardFrames = [
  {
    id: 1,
    scene: "Scene 1",
    time: "0:00 - 0:03", 
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225",
    description: "Wide shot: Hero walks through the city"
  },
  {
    id: 2,
    scene: "Scene 2", 
    time: "0:03 - 0:06",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225", 
    description: "Close-up: Hero's determined expression"
  },
  {
    id: 3,
    scene: "Scene 3",
    time: "0:06 - 0:09",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225",
    description: "Action: Hero leaps across buildings"
  },
  {
    id: 4,
    scene: "Scene 4",
    time: "0:09 - 0:12", 
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225",
    description: "Interior: Meeting in secret hideout"
  },
  {
    id: 5,
    scene: "Scene 5",
    time: "0:12 - 0:15",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225",
    description: "Confrontation: Face-off with villain"
  },
  {
    id: 6,
    scene: "Scene 6", 
    time: "0:15 - 0:18",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225",
    description: "Resolution: Victory celebration"
  }
];

export default function StoryboardGrid({ selectedFrame, onFrameSelect }: StoryboardGridProps) {
  return (
    <div className="glass-card rounded-xl p-6 mb-8">
      <h3 className="font-manrope font-bold text-xl mb-4 flex items-center justify-between">
        <span className="flex items-center">
          <Film className="text-primary mr-3" />
          AI-Generated Storyboard
        </span>
        <div className="flex items-center space-x-2">
          <Button 
            variant="secondary" 
            size="sm"
            data-testid="button-regenerate"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Regenerate
          </Button>
          <Button 
            size="sm"
            className="bg-primary text-white hover:bg-primary/80"
            data-testid="button-edit"
          >
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </div>
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {storyboardFrames.map((frame) => (
          <div
            key={frame.id}
            className={`storyboard-frame rounded-lg p-4 hover-lift cursor-pointer ${
              selectedFrame === frame.id ? 'border-primary' : ''
            }`}
            onClick={() => onFrameSelect(frame.id)}
            data-testid={`frame-${frame.id}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-manrope font-medium text-primary">{frame.scene}</span>
              <span className="text-xs text-muted-foreground">{frame.time}</span>
            </div>
            <img 
              src={frame.image}
              alt={frame.description}
              className="w-full h-32 object-cover rounded mb-2"
            />
            <p className="text-sm text-muted-foreground">{frame.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
