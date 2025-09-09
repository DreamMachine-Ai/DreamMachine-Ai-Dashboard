import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

interface AnimationPlayerProps {
  selectedFrame: number;
}

export default function AnimationPlayer({ selectedFrame }: AnimationPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState("1.0x");

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="glass-card rounded-xl p-6">
      <h3 className="font-manrope font-bold text-xl mb-4 flex items-center">
        <Play className="text-primary mr-3" />
        Rough Animation Preview
      </h3>
      
      {/* Video Player Area */}
      <div className="bg-black rounded-lg aspect-video mb-4 relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450"
          alt="Animation preview frame"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Button
            size="lg"
            className="w-16 h-16 bg-primary/80 rounded-full hover:bg-primary"
            onClick={togglePlayback}
            data-testid="button-play-pause"
          >
            {isPlaying ? (
              <Pause className="text-white text-xl" />
            ) : (
              <Play className="text-white text-xl ml-1" />
            )}
          </Button>
        </div>
        
        {/* Progress overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <div className="flex items-center space-x-4 text-white">
            <span className="text-sm font-mono">00:05</span>
            <div className="flex-1 bg-white/20 rounded-full h-1">
              <div className="bg-primary h-1 rounded-full w-1/3"></div>
            </div>
            <span className="text-sm font-mono">00:18</span>
          </div>
        </div>
      </div>

      {/* Player Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button 
            variant="secondary" 
            size="icon"
            data-testid="button-skip-back"
          >
            <SkipBack className="h-4 w-4" />
          </Button>
          <Button 
            className="bg-primary hover:bg-primary/80"
            size="icon"
            onClick={togglePlayback}
            data-testid="button-play-main"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 text-white" />
            ) : (
              <Play className="h-4 w-4 text-white" />
            )}
          </Button>
          <Button 
            variant="secondary" 
            size="icon"
            data-testid="button-skip-forward"
          >
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Speed:</span>
          <select 
            className="bg-secondary rounded px-3 py-1 text-sm font-manrope"
            value={speed}
            onChange={(e) => setSpeed(e.target.value)}
            data-testid="select-speed"
          >
            <option value="0.5x">0.5x</option>
            <option value="1.0x">1.0x</option>
            <option value="1.5x">1.5x</option>
            <option value="2.0x">2.0x</option>
          </select>
        </div>
      </div>
    </div>
  );
}
