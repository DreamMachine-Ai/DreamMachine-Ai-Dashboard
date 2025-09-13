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
              <h2 className="font-manrope font-bold text-2xl">
                {activeSection === "dashboard" && "AI Storyboard Dashboard"}
                {activeSection === "storyboard" && "Storyboard Generator"}
                {activeSection === "animation" && "Animation Preview"}
                {activeSection === "templates" && "Templates"}
                {activeSection === "export" && "Export Center"}
              </h2>
              <p className="text-muted-foreground">
                {activeSection === "dashboard" && "Transform your scripts into visual stories"}
                {activeSection === "storyboard" && "Generate and view your storyboard frames here."}
                {activeSection === "animation" && "Preview your animation with dummy data."}
                {activeSection === "templates" && "Browse and select visual style templates."}
                {activeSection === "export" && "Export your project in various formats."}
              </p>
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
        {/* Main Content by Section */}
        <main className="flex-1 p-6 overflow-y-auto">
          {activeSection === "dashboard" && (
            <>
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
            </>
          )}
          {activeSection === "storyboard" && (
            <div className="space-y-6">
              <h3 className="font-manrope font-bold text-xl">Storyboard Frames</h3>
              <div className="flex justify-between items-center mb-4">
                <Button variant="default">Add New Frame</Button>
                <Button variant="secondary">Regenerate All</Button>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1,2,3,4,5].map(i => (
                  <li key={i} className="bg-card rounded-lg p-4 shadow flex flex-col">
                    <img src={`https://picsum.photos/seed/storyboard${i}/400/225`} alt={`Storyboard ${i}`} className="rounded mb-2" />
                    <div className="font-semibold mb-1">Scene {i}</div>
                    <div className="text-sm text-muted-foreground mb-2">A brief description for scene {i}.</div>
                    <div className="flex space-x-2 mt-auto">
                      <Button size="sm" variant="secondary">Edit</Button>
                      <Button size="sm" variant="destructive">Delete</Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {activeSection === "animation" && (
            <div className="space-y-6">
              <h3 className="font-manrope font-bold text-xl">Animation Preview</h3>
              <div className="bg-black rounded-lg aspect-video flex flex-col justify-between relative overflow-hidden shadow-lg border border-border">
                {/* Mock video preview image */}
                <img
                  src={`https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450`}
                  alt="Animation preview"
                  className="w-full h-full object-cover opacity-80"
                  style={{ minHeight: '200px', maxHeight: '350px' }}
                />
                {/* Overlay controls */}
                <div className="absolute inset-0 flex flex-col justify-end">
                  {/* Progress bar */}
                  <div className="w-full h-2 bg-gray-700/60">
                    <div className="h-2 bg-primary" style={{ width: '40%' }}></div>
                  </div>
                  {/* Controls */}
                  <div className="flex items-center justify-between px-6 py-3 bg-black/60">
                    <div className="flex items-center">
                      <Button size="icon" variant="secondary"><span className="material-icons">play_arrow</span></Button>
                    </div>
                    <div className="text-white text-xs font-mono">00:12 / 00:30</div>
                    <Button size="icon" variant="ghost"><span className="material-icons">fullscreen</span></Button>
                  </div>
                </div>
              </div>
              <div className="flex space-x-4">
                <Button variant="secondary">Play</Button>
                <Button variant="secondary">Pause</Button>
                <Button variant="secondary">Skip</Button>
                <Button variant="outline">Settings</Button>
              </div>
              <div className="mt-4">
                <span className="font-manrope font-medium">Current Frame:</span> <span>{selectedFrame}</span>
              </div>
            </div>
          )}
          {activeSection === "templates" && (
            <div className="space-y-6">
              <h3 className="font-manrope font-bold text-xl">Templates</h3>
              <div className="flex justify-end mb-2">
                <Button variant="default">Add Template</Button>
              </div>
              <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Cinematic","Cartoon","Sketch","Modern"].map((name, i) => (
                  <li key={name} className="bg-card rounded-lg p-4 flex flex-col items-center">
                    <img src={`https://picsum.photos/seed/template${i}/200/120`} alt={name} className="rounded mb-2" />
                    <div className="font-semibold mb-1">{name}</div>
                    <Button size="sm" variant="secondary">Select</Button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {activeSection === "export" && (
            <div className="space-y-6">
              <h3 className="font-manrope font-bold text-xl">Export Center</h3>
              <div className="bg-card rounded-lg p-6 flex flex-col items-center">
                <div className="mb-4">Choose export format:</div>
                <div className="flex space-x-4 mb-4">
                  <Button variant="secondary">PDF</Button>
                  <Button variant="secondary">GIF</Button>
                  <Button variant="secondary">MP4</Button>
                  <Button variant="secondary">PNG</Button>
                </div>
                <div className="mb-4 w-full flex flex-col items-center">
                  <label className="mb-1 font-manrope">Resolution</label>
                  <select className="border rounded px-3 py-1 w-40">
                    <option>720p</option>
                    <option>1080p</option>
                    <option>4K</option>
                  </select>
                </div>
                <Button className="export-button text-white font-manrope font-medium">Export Now</Button>
              </div>
              <div className="mt-4 text-center text-muted-foreground">No exports yet. Start by exporting your project!</div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
