
"use client";

import { useState } from "react";
import { EventSchedule } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Calendar, 
  Clock, 
  Plus, 
  Trash2, 
  LayoutList, 
  Sparkles, 
  Loader2 
} from "lucide-react";
import { optimizeEventSchedule } from "@/ai/flows/optimize-event-schedule";
import { format, parseISO } from "date-fns";

interface ScheduleSectionProps {
  schedule: EventSchedule[];
  onAddEvent?: (event: Omit<EventSchedule, 'id'>) => void;
  onDeleteEvent?: (eventId: string) => void;
  onOptimize?: (newSchedule: EventSchedule[]) => void;
}

export function ScheduleSection({ schedule, onAddEvent, onDeleteEvent, onOptimize }: ScheduleSectionProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [newEvent, setNewEvent] = useState({ date: '', time: '', description: '' });

  // Group events by date
  const groupedEvents = schedule.reduce((acc, event) => {
    if (!acc[event.date]) acc[event.date] = [];
    acc[event.date].push(event);
    return acc;
  }, {} as Record<string, EventSchedule[]>);

  // Sort dates
  const sortedDates = Object.keys(groupedEvents).sort();

  const handleAdd = () => {
    if (newEvent.date && newEvent.time && newEvent.description) {
      onAddEvent?.(newEvent);
      setNewEvent({ date: '', time: '', description: '' });
      setIsAdding(false);
    }
  };

  const handleOptimize = async () => {
    if (!onOptimize) return;
    setIsOptimizing(true);
    try {
      const result = await optimizeEventSchedule({ events: schedule });
      // Map back generated events to IDs if possible or just replace
      const optimizedWithIds = result.optimizedSchedule.map(e => ({
        ...e,
        id: Math.random().toString(36).substr(2, 9)
      }));
      onOptimize(optimizedWithIds as EventSchedule[]);
    } catch (err) {
      console.error("Optimization failed", err);
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-accent p-3 rounded-2xl text-white shadow-xl">
            <LayoutList className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-accent uppercase italic">Event Schedule</h2>
            <p className="text-muted-foreground font-medium">Plan your journey through the festival</p>
          </div>
        </div>
        
        {onAddEvent && (
          <div className="flex gap-2">
            <Button onClick={handleOptimize} disabled={isOptimizing} variant="outline" className="rounded-full bg-white shadow-md border-primary/30 text-primary hover:bg-primary/5">
              {isOptimizing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
              AI Optimize
            </Button>
            <Button onClick={() => setIsAdding(true)} className="rounded-full shadow-lg bg-accent hover:bg-primary transition-all">
              <Plus className="w-4 h-4 mr-2" /> Add Event
            </Button>
          </div>
        )}
      </div>

      {isAdding && (
        <Card className="glass-morphism border-dashed border-2 border-primary/30 p-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label>Date</Label>
              <Input type="date" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Time</Label>
              <Input type="time" value={newEvent.time} onChange={e => setNewEvent({...newEvent, time: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} placeholder="e.g. Grand Finale" />
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Save Event</Button>
          </div>
        </Card>
      )}

      <div className="grid gap-12">
        {sortedDates.length === 0 ? (
          <div className="text-center py-20 bg-white/50 backdrop-blur rounded-3xl border-2 border-dashed border-primary/20">
             <Calendar className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
             <p className="text-muted-foreground font-bold">No events scheduled yet.</p>
          </div>
        ) : (
          sortedDates.map(date => (
            <div key={date} className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-[2px] flex-grow bg-gradient-to-r from-transparent to-primary/20" />
                <h3 className="text-xl font-black text-primary px-6 py-2 bg-white/80 rounded-full shadow-sm border border-primary/10">
                  {format(parseISO(date), 'EEEE, MMMM do')}
                </h3>
                <div className="h-[2px] flex-grow bg-gradient-to-l from-transparent to-primary/20" />
              </div>

              <div className="grid gap-4">
                {groupedEvents[date].sort((a,b) => a.time.localeCompare(b.time)).map(event => (
                  <Card key={event.id} className="group glass-morphism border-none shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
                    <CardContent className="p-6 flex items-center justify-between gap-6">
                      <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-xl text-accent font-black">
                          <Clock className="w-4 h-4" />
                          <span>{event.time}</span>
                        </div>
                        <p className="text-xl font-bold text-accent">{event.description}</p>
                      </div>
                      
                      {onDeleteEvent && (
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
                          onClick={() => onDeleteEvent(event.id)}
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
