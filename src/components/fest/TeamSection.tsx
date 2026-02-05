
"use client";

import { Team } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { ImagePlus, Edit2, Check, X, Shield } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface TeamSectionProps {
  teams: Team[];
  onUpdate?: (teamId: string, updates: Partial<Team>) => void;
}

export function TeamSection({ teams, onUpdate }: TeamSectionProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<Team>>({});

  const startEdit = (team: Team) => {
    setEditingId(team.id);
    setEditValues({ name: team.name, captain: team.captain, viceCaptain: team.viceCaptain });
  };

  const save = () => {
    if (editingId) {
      onUpdate?.(editingId, editValues);
      setEditingId(null);
    }
  };

  return (
    <Card className="shadow-2xl border-none glass-morphism overflow-hidden">
      <CardHeader className="bg-accent text-white py-6 flex flex-row items-center gap-4">
        <Shield className="w-8 h-8" />
        <div>
          <CardTitle className="text-2xl font-bold">Participating Teams</CardTitle>
          <p className="text-accent-foreground/70 text-sm">Meet the warriors of this festival</p>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50">
              <TableHead className="w-[80px] text-center">Logo</TableHead>
              <TableHead className="font-bold">Team Name</TableHead>
              <TableHead className="font-bold">Captain</TableHead>
              <TableHead className="font-bold">Vice-Captain</TableHead>
              {onUpdate && <TableHead className="w-[100px] text-right">Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {teams.map((team) => (
              <TableRow key={team.id} className="hover:bg-primary/5 transition-colors h-24">
                <TableCell>
                  <div className="relative w-12 h-12 mx-auto group">
                    <Image src={team.logo} alt={team.name} fill className="rounded-xl shadow bg-white object-contain" />
                    {onUpdate && (
                      <label className="absolute inset-0 flex items-center justify-center bg-black/40 text-white rounded-xl opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                        <input type="file" className="hidden" onChange={(e) => {
                           const file = e.target.files?.[0];
                           if (file) onUpdate(team.id, { logo: URL.createObjectURL(file) });
                        }} />
                        <ImagePlus className="w-5 h-5" />
                      </label>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  {editingId === team.id ? (
                    <Input value={editValues.name} onChange={(e) => setEditValues({...editValues, name: e.target.value})} />
                  ) : (
                    <span className="font-bold text-accent" style={{ borderLeft: `4px solid ${team.color}`, paddingLeft: '8px' }}>
                      {team.name}
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  {editingId === team.id ? (
                    <Input value={editValues.captain} onChange={(e) => setEditValues({...editValues, captain: e.target.value})} />
                  ) : (
                    <span className="font-medium">{team.captain}</span>
                  )}
                </TableCell>
                <TableCell>
                  {editingId === team.id ? (
                    <Input value={editValues.viceCaptain} onChange={(e) => setEditValues({...editValues, viceCaptain: e.target.value})} />
                  ) : (
                    <span className="font-medium">{team.viceCaptain}</span>
                  )}
                </TableCell>
                {onUpdate && (
                  <TableCell className="text-right">
                    {editingId === team.id ? (
                      <div className="flex justify-end gap-1">
                        <Button size="icon" variant="ghost" onClick={save} className="text-green-600"><Check className="w-4 h-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => setEditingId(null)} className="text-red-600"><X className="w-4 h-4" /></Button>
                      </div>
                    ) : (
                      <Button size="icon" variant="ghost" onClick={() => startEdit(team)} className="text-primary hover:bg-primary/10">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
