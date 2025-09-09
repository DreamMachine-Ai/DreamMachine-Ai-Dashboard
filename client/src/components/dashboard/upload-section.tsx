import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileText, Upload } from "lucide-react";

interface UploadSectionProps {
  isProcessing: boolean;
  onProcessingChange: (processing: boolean) => void;
}

export default function UploadSection({ isProcessing, onProcessingChange }: UploadSectionProps) {
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = () => {
    onProcessingChange(true);
    
    // Simulate processing
    setTimeout(() => {
      onProcessingChange(false);
    }, 3000);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFileUpload();
  };

  return (
    <div className="glass-card rounded-xl p-6">
      <h3 className="font-manrope font-bold text-xl mb-4 flex items-center">
        <Upload className="text-primary mr-3" />
        Live Storyboard Demo
      </h3>
      
      <div 
        className={`upload-zone border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          dragOver ? 'border-primary' : 'border-primary/50'
        }`}
        onClick={handleFileUpload}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        data-testid="upload-zone"
      >
        <FileText className="text-primary text-3xl mb-4 mx-auto" />
        <p className="font-manrope font-medium text-lg mb-2">Drop your script here</p>
        <p className="text-muted-foreground">Supports .txt, .pdf, .docx files</p>
        <Button 
          className="mt-4 bg-primary text-white hover:bg-primary/80"
          data-testid="button-browse-files"
        >
          Browse Files
        </Button>
      </div>
      
      {/* Processing Status */}
      {isProcessing && (
        <div className="mt-4" data-testid="processing-status">
          <div className="bg-secondary/50 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-primary rounded-full pulse-glow"></div>
              <span className="font-manrope font-medium">AI Processing Script...</span>
            </div>
            <div className="mt-2 bg-secondary rounded-full h-2">
              <div className="bg-gradient-to-r from-primary to-accent h-2 rounded-full w-3/4 transition-all duration-1000"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
