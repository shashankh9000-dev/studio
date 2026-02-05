
"use client";

import { Team, Game, Point } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Trophy, Edit2, Check, X } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface PointsSectionProps {
  teams: Team[];
  games: Game[];
  points: Point[];
  onUpdatePoints?: (teamId: string, gameId: string, value: number) => void;
  onUpdateGameName?: (gameId: string, name: string) => void;
}

export function PointsSection({ teams, games, points, onUpdatePoints, onUpdateGameName }: PointsSectionProps) {
  const [editingGameId, setEditingGameId] = useState<string | null>(null);
  const [tempGameName, setTempGameName] = useState("");

  const getPoint = (teamId: string, gameId: string) => {
    return points.find(p => p.teamId === teamId && p.gameId === gameId)?.value || 0;
  };

  return (
    <Card className="shadow-2xl border-none glass-morphism overflow-hidden">
      <CardHeader className="bg-primary text-white py-6 flex flex-row items-center gap-4">
        <Trophy className="w-8 h-8" />
        <div>
          <CardTitle className="text-2xl font-bold">Games Scoreboard</CardTitle>
          <p className="text-primary-foreground/70 text-sm">Real-time point standings per game</p>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50">
              <TableHead className="font-bold">Team</TableHead>
              {games.map(game => (
                <TableHead key={game.id} className="text-center font-bold">
                  {editingGameId === game.id ? (
                    <div className="flex items-center gap-1 justify-center">
                      <Input 
                        value={tempGameName} 
                        onChange={(e) => setTempGameName(e.target.value)} 
                        className="h-7 w-24 text-xs"
                      />
                      <Button size="icon" variant="ghost" className="h-6 w-6 text-green-600" onClick={() => { onUpdateGameName?.(game.id, tempGameName); setEditingGameId(null); }}><Check className="w-3 h-3" /></Button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 group">
                      {game.name}
                      {onUpdateGameName && (
                        <button onClick={() => { setEditingGameId(game.id); setTempGameName(game.name); }} className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Edit2 className="w-3 h-3 text-primary" />
                        </button>
                      )}
                    </div>
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {teams.map((team) => (
              <TableRow key={team.id} className="hover:bg-primary/5">
                <TableCell className="font-bold text-accent">{team.name}</TableCell>
                {games.map(game => (
                  <TableCell key={game.id} className="text-center">
                    {onUpdatePoints ? (
                      <Input 
                        type="number" 
                        value={getPoint(team.id, game.id)} 
                        onChange={(e) => onUpdatePoints(team.id, game.id, parseInt(e.target.value) || 0)}
                        className="w-16 h-8 mx-auto text-center font-bold border-primary/20"
                      />
                    ) : (
                      <span className="font-black text-lg text-primary">{getPoint(team.id, game.id)}</span>
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
