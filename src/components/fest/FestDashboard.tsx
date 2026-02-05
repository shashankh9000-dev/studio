
"use client";

import { useState, useEffect } from "react";
import { UserState, FestSettings, Team, Game, Point, EventSchedule } from "@/lib/types";
import { INITIAL_SETTINGS, INITIAL_TEAMS, INITIAL_GAMES, INITIAL_POINTS, INITIAL_SCHEDULE } from "@/lib/mock-data";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { TeamSection } from "./TeamSection";
import { PointsSection } from "./PointsSection";
import { RankingSection } from "./RankingSection";
import { ScheduleSection } from "./ScheduleSection";
import { FooterSection } from "./FooterSection";
import { Button } from "@/components/ui/button";
import { LogOut, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FestDashboardProps {
  user: UserState;
  onLogout: () => void;
}

export function FestDashboard({ user, onLogout }: FestDashboardProps) {
  const { toast } = useToast();
  // Using LocalStorage to simulate real-time persistence for the session
  const [settings, setSettings] = useState<FestSettings>(INITIAL_SETTINGS);
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [points, setPoints] = useState<Point[]>(INITIAL_POINTS);
  const [schedule, setSchedule] = useState<EventSchedule[]>(INITIAL_SCHEDULE);

  useEffect(() => {
    const data = localStorage.getItem('fest_data');
    if (data) {
      const parsed = JSON.parse(data);
      setSettings(parsed.settings);
      setTeams(parsed.teams);
      setGames(parsed.games);
      setPoints(parsed.points);
      setSchedule(parsed.schedule);
    }
  }, []);

  const persistData = (newSettings?: FestSettings, newTeams?: Team[], newGames?: Game[], newPoints?: Point[], newSchedule?: EventSchedule[]) => {
    const data = {
      settings: newSettings || settings,
      teams: newTeams || teams,
      games: newGames || games,
      points: newPoints || points,
      schedule: newSchedule || schedule
    };
    localStorage.setItem('fest_data', JSON.stringify(data));
    
    // Notify "Simulated Real-time sync"
    if (user.isAdmin) {
      toast({
        title: "Saved!",
        description: "Changes are now live for all viewers.",
      });
    }
  };

  const updateSettings = (updates: Partial<FestSettings>) => {
    const updated = { ...settings, ...updates };
    setSettings(updated);
    persistData(updated);
  };

  const updateTeam = (teamId: string, updates: Partial<Team>) => {
    const updated = teams.map(t => t.id === teamId ? { ...t, ...updates } : t);
    setTeams(updated);
    persistData(undefined, updated);
  };

  const updatePoints = (teamId: string, gameId: string, value: number) => {
    const updated = points.map(p => (p.teamId === teamId && p.gameId === gameId) ? { ...p, value } : p);
    setPoints(updated);
    persistData(undefined, undefined, undefined, updated);
  };

  const updateGameName = (gameId: string, name: string) => {
    const updated = games.map(g => g.id === gameId ? { ...g, name } : g);
    setGames(updated);
    persistData(undefined, undefined, updated);
  };

  const addEvent = (event: Omit<EventSchedule, 'id'>) => {
    const newEvent = { ...event, id: Math.random().toString(36).substr(2, 9) };
    const updated = [...schedule, newEvent];
    setSchedule(updated);
    persistData(undefined, undefined, undefined, undefined, updated);
  };

  const deleteEvent = (eventId: string) => {
    const updated = schedule.filter(e => e.id !== eventId);
    setSchedule(updated);
    persistData(undefined, undefined, undefined, undefined, updated);
  };

  const reorderSchedule = (newSchedule: EventSchedule[]) => {
    setSchedule(newSchedule);
    persistData(undefined, undefined, undefined, undefined, newSchedule);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background with dynamic blur */}
      <div 
        className="fixed inset-0 z-[-1] bg-cover bg-center transition-all duration-700" 
        style={{ 
          backgroundImage: `url(${settings.backgroundImage})`,
          filter: settings.bgBlur ? 'blur(10px) brightness(0.9)' : 'none'
        }}
      />
      <div className="fixed inset-0 z-[-1] bg-background/60" />

      <Header settings={settings} onUpdate={user.isAdmin ? updateSettings : undefined} />
      
      <main className="flex-grow container mx-auto px-4 py-8 space-y-16">
        <HeroSection settings={settings} onUpdate={user.isAdmin ? updateSettings : undefined} />
        
        <section id="teams" className="scroll-mt-24">
          <TeamSection teams={teams} onUpdate={user.isAdmin ? updateTeam : undefined} />
        </section>

        <section id="points" className="scroll-mt-24">
          <PointsSection 
            teams={teams} 
            games={games} 
            points={points} 
            onUpdatePoints={user.isAdmin ? updatePoints : undefined}
            onUpdateGameName={user.isAdmin ? updateGameName : undefined}
          />
        </section>

        <section id="rankings" className="scroll-mt-24">
          <RankingSection teams={teams} games={games} points={points} />
        </section>

        <section id="schedule" className="scroll-mt-24">
          <ScheduleSection 
            schedule={schedule} 
            onAddEvent={user.isAdmin ? addEvent : undefined}
            onDeleteEvent={user.isAdmin ? deleteEvent : undefined}
            onOptimize={user.isAdmin ? reorderSchedule : undefined}
          />
        </section>
      </main>

      <FooterSection settings={settings} onUpdate={user.isAdmin ? updateSettings : undefined} />

      {/* Admin Floating indicator */}
      {user.isAdmin && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-full shadow-2xl animate-fade-in border-2 border-primary/20">
          <ShieldCheck className="w-5 h-5" />
          <span className="font-bold text-sm">Admin Access</span>
        </div>
      )}

      {/* Logout button */}
      <div className="fixed top-24 right-6 z-50">
        <Button variant="outline" size="icon" onClick={onLogout} className="rounded-full shadow-lg bg-white/80 backdrop-blur hover:bg-destructive hover:text-white transition-all">
          <LogOut className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
