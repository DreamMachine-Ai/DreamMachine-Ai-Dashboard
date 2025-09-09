import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function ExportControls() {
  const [format, setFormat] = useState("gif");
  const [quality, setQuality] = useState(3);
  const [resolution, setResolution] = useState("1080p");
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false);
    }, 3000);
  };

  return (
    <div className="glass-card rounded-xl p-6">
      <h3 className="font-manrope font-bold text-xl mb-4 flex items-center">
        <Download className="text-primary mr-3" />
        Export Preview
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-manrope font-medium mb-2">Format</label>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="radio" 
                name="format" 
                value="pdf" 
                checked={format === "pdf"}
                onChange={(e) => setFormat(e.target.value)}
                className="text-primary"
                data-testid="radio-pdf"
              />
              <span className="text-sm">PDF Storyboard</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="radio" 
                name="format" 
                value="gif" 
                checked={format === "gif"}
                onChange={(e) => setFormat(e.target.value)}
                className="text-primary"
                data-testid="radio-gif"
              />
              <span className="text-sm">Animated GIF</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="radio" 
                name="format" 
                value="mp4" 
                checked={format === "mp4"}
                onChange={(e) => setFormat(e.target.value)}
                className="text-primary"
                data-testid="radio-mp4"
              />
              <span className="text-sm">MP4 Video</span>
            </label>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-manrope font-medium mb-2">Quality</label>
          <div className="relative">
            <input 
              type="range" 
              min="1" 
              max="5" 
              value={quality}
              onChange={(e) => setQuality(parseInt(e.target.value))}
              className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
              data-testid="slider-quality"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-manrope font-medium mb-2">Resolution</label>
          <select 
            className="w-full bg-secondary rounded-lg px-3 py-2 text-sm font-manrope"
            value={resolution}
            onChange={(e) => setResolution(e.target.value)}
            data-testid="select-resolution"
          >
            <option value="720p">720p (HD)</option>
            <option value="1080p">1080p (Full HD)</option>
            <option value="4k">4K (Ultra HD)</option>
          </select>
        </div>
        
        <Button 
          className="export-button w-full py-3 text-white font-manrope font-medium"
          onClick={handleExport}
          disabled={isExporting}
          data-testid="button-export"
        >
          <Download className="mr-2 h-4 w-4" />
          {isExporting ? "Exporting..." : "Export Animation"}
        </Button>
        
        <div className="text-center">
          <p className="text-xs text-muted-foreground">Estimated size: ~2.5 MB</p>
        </div>
      </div>
    </div>
  );
}
