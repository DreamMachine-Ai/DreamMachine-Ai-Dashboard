import { Palette } from "lucide-react";

interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateChange: (template: string) => void;
}

const templates = [
  {
    id: "cinematic",
    name: "Cinematic",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120"
  },
  {
    id: "cartoon", 
    name: "Cartoon",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120"
  },
  {
    id: "sketch",
    name: "Sketch", 
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120"
  },
  {
    id: "modern",
    name: "Modern",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120"
  }
];

export default function TemplateSelector({ selectedTemplate, onTemplateChange }: TemplateSelectorProps) {
  return (
    <div className="glass-card rounded-xl p-6">
      <h3 className="font-manrope font-bold text-xl mb-4 flex items-center">
        <Palette className="text-primary mr-3" />
        Visual Style Templates
      </h3>
      
      <div className="grid grid-cols-2 gap-3">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`bg-secondary/50 rounded-lg p-4 cursor-pointer transition-colors hover:bg-secondary ${
              selectedTemplate === template.id ? 'border border-primary' : ''
            }`}
            onClick={() => onTemplateChange(template.id)}
            data-testid={`template-${template.id}`}
          >
            <img 
              src={template.image}
              alt={`${template.name} style template`}
              className="w-full h-16 object-cover rounded mb-2"
            />
            <p className="font-manrope font-medium text-sm">{template.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
