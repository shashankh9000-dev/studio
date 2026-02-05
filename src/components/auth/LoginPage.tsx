
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

interface LoginPageProps {
  onLogin: (email: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onLogin(email);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-fest-gradient p-4 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>
      
      <Card className="w-full max-w-md border-none shadow-2xl glass-morphism animate-fade-in">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto bg-primary w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg mb-4">
            <Sparkles className="w-8 h-8" />
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight text-accent">FestManagerPro</CardTitle>
          <CardDescription className="text-muted-foreground text-lg">
            Enter your email to join the festival
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="college@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 text-lg border-2 focus:ring-accent rounded-xl"
              />
            </div>
            <Button type="submit" className="w-full h-12 text-lg font-bold bg-accent hover:bg-primary transition-all rounded-xl shadow-lg">
              Enter Fest
            </Button>
          </form>
          <p className="mt-8 text-center text-sm text-muted-foreground font-medium">
            Authorized admins get special management access
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
