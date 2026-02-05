
"use client";

import { useState } from "react";
import { FestSettings } from "@/lib/types";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Instagram, Mail, Info, Edit3, Check, X, MapPin } from "lucide-react";

interface FooterSectionProps {
  settings: FestSettings;
  onUpdate?: (updates: Partial<FestSettings>) => void;
}

export function FooterSection({ settings, onUpdate }: FooterSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [values, setValues] = useState({ 
    aboutUs: settings.aboutUs, 
    instagram: settings.instagram, 
    contactUs: settings.contactUs 
  });

  const save = () => {
    onUpdate?.(values);
    setIsEditing(false);
  };

  return (
    <footer className="bg-accent text-white mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* About Us */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Info className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-black uppercase italic">About Us</h3>
            </div>
            {isEditing ? (
              <Textarea 
                value={values.aboutUs} 
                onChange={(e) => setValues({...values, aboutUs: e.target.value})}
                className="bg-white/10 border-white/20 text-white min-h-[100px]"
              />
            ) : (
              <p className="text-white/70 leading-relaxed font-medium">
                {settings.aboutUs}
              </p>
            )}
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-black uppercase italic">Contact Us</h3>
            </div>
            {isEditing ? (
              <Input 
                value={values.contactUs} 
                onChange={(e) => setValues({...values, contactUs: e.target.value})}
                className="bg-white/10 border-white/20 text-white"
              />
            ) : (
              <a href={`mailto:${settings.contactUs}`} className="text-white/70 font-medium hover:text-primary transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" /> {settings.contactUs}
              </a>
            )}
            <div className="flex items-center gap-2 text-white/70">
               <MapPin className="w-4 h-4" /> <span>Main Campus Auditorium</span>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Instagram className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-black uppercase italic">Instagram</h3>
            </div>
            {isEditing ? (
              <Input 
                value={values.instagram} 
                onChange={(e) => setValues({...values, instagram: e.target.value})}
                className="bg-white/10 border-white/20 text-white"
              />
            ) : (
              <a href="#" className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl transition-all border border-white/10 group">
                <Instagram className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="font-bold">{settings.instagram}</span>
              </a>
            )}
          </div>
        </div>

        {onUpdate && (
          <div className="mt-12 pt-8 border-t border-white/10 flex justify-center">
            {isEditing ? (
              <div className="flex gap-4">
                <Button onClick={save} className="bg-primary hover:bg-white hover:text-primary"><Check className="w-4 h-4 mr-2" /> Save Footer</Button>
                <Button variant="outline" onClick={() => { setValues({aboutUs: settings.aboutUs, instagram: settings.instagram, contactUs: settings.contactUs}); setIsEditing(false); }} className="text-white border-white/20 hover:bg-white/10"><X className="w-4 h-4 mr-2" /> Cancel</Button>
              </div>
            ) : (
              <Button variant="ghost" className="text-white/50 hover:text-white" onClick={() => setIsEditing(true)}>
                <Edit3 className="w-4 h-4 mr-2" /> Edit Footer Info
              </Button>
            )}
          </div>
        )}

        <div className="mt-16 pt-8 border-t border-white/10 text-center space-y-4">
          <p className="text-white/40 text-sm font-bold tracking-widest uppercase">
            &copy; 2024 FestManagerPro • Built for the ultimate college experience
          </p>
          <div className="flex justify-center gap-8 text-white/20 text-xs font-black uppercase">
             <span>Terms of Service</span>
             <span>Privacy Policy</span>
             <span>Admin Portal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
