"use client";

import { useState } from "react";
import { FestSettings } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ImagePlus, Edit3, Check, X, Palette } from "lucide-react";
import Image from "next/image";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface HeroSectionProps {
  settings: FestSettings;
  onUpdate?: (updates: Partial<FestSettings>) => void;
}

export function HeroSection({ settings, onUpdate }: HeroSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [eventName, setEventName] = useState(settings.eventName);

  const save = () => {
    onUpdate?.({ eventName });
    setIsEditing(false);
  };

  return (
    <section className="flex flex-col items-center justify-center pt-12 text-center space-y-8 animate-fade-in">
      <div className="relative group">
        <div className="relative w-48 h-48 md:w-64 md:h-64 animate-bounce-slow">
           <Image 
            src={settings.festLogo} 
            alt="Fest Logo" 
            fill 
            className="object-contain drop-shadow-2xl"
          />
        </div>
        {onUpdate && (
          <label className="absolute bottom-2 right-2 flex items-center justify-center bg-primary text-white w-10 h-10 rounded-full shadow-xl opacity-0 group-hover:opacity-100 cursor-pointer transition-all hover:scale-110">
            <input type="file" className="hidden" onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                 const url = URL.createObjectURL(file);
                 onUpdate({ festLogo: url });
              }
            }} />
            <ImagePlus className="w-5 h-5" />
          </label>
        )}
      </div>

      <div className="space-y-4 max-w-4xl px-4">
        {isEditing ? (
          <div className="flex flex-col items-center gap-4">
            <Input 
              value={eventName} 
              onChange={(e) => setEventName(e.target.value)} 
              className="text-4xl md:text-6xl font-bold h-20 text-center max-w-2xl bg-white/50 backdrop-blur"
            />
            <div className="flex gap-2">
              <Button onClick={save} className="bg-accent"><Check className="w-4 h-4 mr-2" /> Save Title</Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}><X className="w-4 h-4 mr-2" /> Cancel</Button>
            </div>
          </div>
        ) : (
          <div className="relative group inline-block">
            <h1 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-fest-gradient animate-live-glow uppercase tracking-tighter py-4 leading-[1.1] text-stroke-accent">
              {settings.eventName}
            </h1>
            {onUpdate && (
              <button 
                onClick={() => setIsEditing(true)} 
                className="absolute -top-4 -right-8 p-2 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
              >
                <Edit3 className="w-5 h-5 text-primary" />
              </button>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
           {onUpdate && (
             <Popover>
               <PopoverTrigger asChild>
                 <Button variant="outline" className="rounded-full shadow-md bg-white/80 backdrop-blur border-primary/20">
                   <Palette className="w-4 h-4 mr-2" /> Customize Look
                 </Button>
               </PopoverTrigger>
               <PopoverContent className="w-80 space-y-6 p-6">
                 <div className="space-y-4">
                    <h4 className="font-bold text-accent">Background Controls</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="blur-mode">Background Blur</Label>
                        <Switch 
                          id="blur-mode" 
                          checked={settings.bgBlur} 
                          onCheckedChange={(checked) => onUpdate({ bgBlur: checked })} 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Update Image</Label>
                        <Input 
                          type="file" 
                          className="cursor-pointer" 
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) onUpdate({ backgroundImage: URL.createObjectURL(file) });
                          }} 
                        />
                      </div>
                    </div>
                 </div>
               </PopoverContent>
             </Popover>
           )}
        </div>
      </div>
    </section>
  );
}
