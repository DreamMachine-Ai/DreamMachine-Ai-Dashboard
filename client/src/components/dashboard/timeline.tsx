import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Expand, Clock } from "lucide-react";

interface TimelineProps {
  selectedScene: number;
  onSceneSelect: (scene: number) => void;
}

const timelineScenes = [
  {
    id: 1,
    time: "0:00",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=40",
    title: "Establishing Shot",
    description: "Wide shot of the hero walking through a futuristic cityscape at sunset. Camera pans slowly to follow movement.",
    duration: "3s",
    shotType: "Wide Shot",
    location: "Exterior"
  },
  {
    id: 2,
    time: "0:03", 
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=40",
    title: "Character Focus",
    description: "Close-up of hero's determined expression. Dramatic lighting emphasizes resolve.",
    duration: "3s",
    shotType: "Close-up",
    location: "Exterior"
  },
  {
    id: 3,
    time: "0:06",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=40", 
    title: "Action Sequence",
    description: "Hero leaps across buildings. Dynamic camera movement follows the action.",
    duration: "3s",
    shotType: "Action",
    location: "Exterior"
  },
  {
    id: 4,
    time: "0:09",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=40",
    title: "Interior Meeting", 
    description: "Meeting in secret hideout. Atmospheric lighting creates tension.",
    duration: "3s",
    shotType: "Medium Shot",
    location: "Interior"
  }
];

export default function Timeline({ selectedScene, onSceneSelect }: TimelineProps) {
  const [playheadPosition, setPlayheadPosition] = useState(8);

  const selectedSceneData = timelineScenes.find(scene => scene.id === selectedScene) || timelineScenes[0];

  return (
    <div className="glass-card rounded-xl p-6 mt-6">
      <h3 className="font-manrope font-bold text-xl mb-4 flex items-center justify-between">
        <span className="flex items-center">
          <Clock className="text-primary mr-3" />
          AI Scene Timeline
        </span>
        <Button 
          variant="secondary" 
          size="sm"
          data-testid="button-fullscreen"
        >
          <Expand className="mr-2 h-4 w-4" />
          Full Screen
        </Button>
      </h3>
      
      {/* Timeline Track */}
      <div className="relative">
        <div className="timeline-track h-20 rounded-lg mb-4 relative overflow-hidden">
          {timelineScenes.map((scene, index) => (
            <div
              key={scene.id}
              className={`absolute top-2 w-16 h-16 bg-secondary rounded cursor-pointer hover:scale-105 transition-transform ${
                selectedScene === scene.id ? 'border-2 border-primary' : 'border border-border'
              }`}
              style={{ left: `${index * 80}px` }}
              onClick={() => {
                onSceneSelect(scene.id);
                setPlayheadPosition(index * 80 + 32);
              }}
              data-testid={`scene-${scene.id}`}
            >
              <div className="p-1">
                <img 
                  src={scene.image}
                  alt={`Scene ${scene.id} thumbnail`}
                  className="w-full h-8 object-cover rounded-sm"
                />
                <p className="text-xs text-center mt-1">S{scene.id}</p>
              </div>
            </div>
          ))}
          
          {/* Playhead */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-primary transition-all duration-300"
            style={{ left: `${playheadPosition}px` }}
          >
            <div className="w-3 h-3 bg-primary rounded-full -translate-x-1/2 -translate-y-1"></div>
          </div>
        </div>
        
        {/* Time Markers */}
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0:00</span>
          <span>0:05</span>
          <span>0:10</span>
          <span>0:15</span>
          <span>0:18</span>
        </div>
      </div>
      
      {/* Scene Details */}
      <div className="mt-4 bg-secondary/30 rounded-lg p-4" data-testid="scene-details">
        <h4 className="font-manrope font-semibold mb-2">
          Scene {selectedScene}: {selectedSceneData.title}
        </h4>
        <p className="text-sm text-muted-foreground mb-2">
          {selectedSceneData.description}
        </p>
        <div className="flex items-center space-x-4 text-xs">
          <span className="bg-primary/20 px-2 py-1 rounded">
            Duration: {selectedSceneData.duration}
          </span>
          <span className="bg-secondary px-2 py-1 rounded">
            {selectedSceneData.shotType}
          </span>
          <span className="bg-secondary px-2 py-1 rounded">
            {selectedSceneData.location}
          </span>
        </div>
      </div>
    </div>
  );
}
