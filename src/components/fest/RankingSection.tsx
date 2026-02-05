
"use client";

import { Team, Game, Point } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Medal } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface RankingSectionProps {
  teams: Team[];
  games: Game[];
  points: Point[];
}

export function RankingSection({ teams, games, points }: RankingSectionProps) {
  const teamScores = teams.map(team => {
    const total = points
      .filter(p => p.teamId === team.id)
      .reduce((sum, p) => sum + p.value, 0);
    return { ...team, total };
  }).sort((a, b) => b.total - a.total);

  const getRankBadge = (index: number) => {
    switch(index) {
      case 0: return <Badge className="bg-yellow-400 text-yellow-950 font-black">#1 GOLD</Badge>;
      case 1: return <Badge className="bg-slate-300 text-slate-900 font-black">#2 SILVER</Badge>;
      case 2: return <Badge className="bg-amber-600 text-amber-50 font-black">#3 BRONZE</Badge>;
      default: return <Badge variant="outline" className="font-bold">#{index + 1}</Badge>;
    }
  };

  return (
    <Card className="shadow-2xl border-none glass-morphism overflow-hidden animate-fade-in">
      <CardHeader className="bg-fest-gradient text-white py-8 flex flex-row items-center gap-4">
        <Medal className="w-10 h-10 animate-bounce" />
        <div>
          <CardTitle className="text-3xl font-black italic uppercase">Championship Rankings</CardTitle>
          <p className="text-white/70 text-sm">Overall points tally and official leaderboard</p>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50">
              <TableHead className="w-[120px] font-bold">Rank</TableHead>
              <TableHead className="font-bold">Team Name</TableHead>
              {games.map(g => (
                <TableHead key={g.id} className="text-center font-medium opacity-60 text-xs uppercase tracking-wider">{g.name}</TableHead>
              ))}
              <TableHead className="text-right font-black text-accent text-lg">TOTAL</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teamScores.map((team, index) => (
              <TableRow key={team.id} className={`transition-all ${index === 0 ? 'bg-yellow-50/50 hover:bg-yellow-100/50' : 'hover:bg-primary/5'}`}>
                <TableCell>{getRankBadge(index)}</TableCell>
                <TableCell className="font-bold text-accent text-lg">{team.name}</TableCell>
                {games.map(g => (
                  <TableCell key={g.id} className="text-center opacity-70">
                    {points.find(p => p.teamId === team.id && p.gameId === g.id)?.value || 0}
                  </TableCell>
                ))}
                <TableCell className="text-right">
                  <span className="text-3xl font-black text-primary drop-shadow-sm">{team.total}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
