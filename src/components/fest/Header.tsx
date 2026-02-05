
"use client";

import { useState } from "react";
import { FestSettings } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ImagePlus, Edit3, Check, X } from "lucide-react";
import Image from "next/image";

interface HeaderProps {
  settings: FestSettings;
  onUpdate?: (updates: Partial<FestSettings>) => void;
}

export function Header({ settings, onUpdate }: HeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(settings.collegeName);

  const save = () => {
    onUpdate?.({ collegeName: name });
    setIsEditing(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-morphism border-b h-20 px-4 md:px-8 flex items-center justify-between transition-all">
      <div className="flex items-center gap-4">
        <div className="relative w-12 h-12 group">
          <Image 
            src={settings.collegeLogo} 
            alt="College Logo" 
            width={48} 
            height={48} 
            className="rounded-full bg-white shadow-md object-contain"
          />
          {onUpdate && (
            <label className="absolute inset-0 flex items-center justify-center bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
              <input type="file" className="hidden" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                   // In a real app, upload to storage and get URL
                   const url = URL.createObjectURL(file);
                   onUpdate({ collegeLogo: url });
                }
              }} />
              <ImagePlus className="w-5 h-5" />
            </label>
          )}
        </div>
        
        <div className="flex flex-col">
          <span className="text-xs font-bold text-primary uppercase tracking-widest">Welcome to</span>
          {isEditing ? (
            <div className="flex items-center gap-2">
              <Input 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                className="h-8 font-bold text-accent min-w-[200px]"
              />
              <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600" onClick={save}><Check className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" className="h-8 w-8 text-red-600" onClick={() => { setName(settings.collegeName); setIsEditing(false); }}><X className="h-4 w-4" /></Button>
            </div>
          ) : (
            <div className="flex items-center gap-2 group">
              <h2 className="text-xl md:text-2xl font-bold text-accent leading-none">{settings.collegeName}</h2>
              {onUpdate && (
                <button onClick={() => setIsEditing(true)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <Edit3 className="w-4 h-4 text-primary" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-6">
        {['Teams', 'Points', 'Rankings', 'Schedule'].map(item => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-bold uppercase tracking-wider hover:text-primary transition-colors">
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}
