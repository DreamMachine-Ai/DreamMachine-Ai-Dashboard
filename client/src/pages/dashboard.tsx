import { useState } from "react";
import Sidebar from "@/components/dashboard/sidebar";
import StatsCards from "@/components/dashboard/stats-cards";
import UploadSection from "@/components/dashboard/upload-section";
import TemplateSelector from "@/components/dashboard/template-selector";
import StoryboardGrid from "@/components/dashboard/storyboard-grid";
import AnimationPlayer from "@/components/dashboard/animation-player";
import ExportControls from "@/components/dashboard/export-controls";
import Timeline from "@/components/dashboard/timeline";
import { Button } from "@/components/ui/button";
import { Bell, Plus } from "lucide-react";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [selectedTemplate, setSelectedTemplate] = useState("cinematic");
  const [selectedFrame, setSelectedFrame] = useState(1);
  const [selectedScene, setSelectedScene] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  return (
    <div className="flex h-screen">
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-manrope font-bold text-2xl">AI Storyboard Dashboard</h2>
              <p className="text-muted-foreground">Transform your scripts into visual stories</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="secondary"
                size="icon"
                data-testid="button-notifications"
              >
                <Bell className="h-4 w-4" />
              </Button>
              <Button
                className="export-button text-white font-manrope font-medium"
                data-testid="button-new-project"
              >
                <Plus className="mr-2 h-4 w-4" />
                New Project
              </Button>
            </div>
          </div>
        </header>

        {/* Main Dashboard Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {/* Quick Stats */}
          <StatsCards />

          {/* Live Demo Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <UploadSection 
              isProcessing={isProcessing} 
              onProcessingChange={setIsProcessing} 
            />
            <TemplateSelector 
              selectedTemplate={selectedTemplate}
              onTemplateChange={setSelectedTemplate}
            />
          </div>

          {/* Generated Storyboard */}
          <StoryboardGrid 
            selectedFrame={selectedFrame}
            onFrameSelect={setSelectedFrame}
          />

          {/* Animation Preview & Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <AnimationPlayer selectedFrame={selectedFrame} />
            </div>
            <ExportControls />
          </div>

          {/* Interactive Timeline */}
          <Timeline 
            selectedScene={selectedScene}
            onSceneSelect={setSelectedScene}
          />
        </main>
      </div>
    </div>
  );
}
