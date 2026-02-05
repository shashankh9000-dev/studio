
"use client";

import { useState, useEffect } from "react";
import { LoginPage } from "@/components/auth/LoginPage";
import { FestDashboard } from "@/components/fest/FestDashboard";
import { UserState } from "@/lib/types";

export default function Home() {
  const [user, setUser] = useState<UserState>({ email: null, isAdmin: false });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const savedUser = localStorage.getItem("fest_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (email: string) => {
    const adminEmails = ["awantisrujana@gmail.com", "siddharthaawanti9@gmail.com"];
    const newUser = {
      email,
      isAdmin: adminEmails.includes(email.toLowerCase()),
    };
    setUser(newUser);
    localStorage.setItem("fest_user", JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser({ email: null, isAdmin: false });
    localStorage.removeItem("fest_user");
  };

  if (!hydrated) return null;

  if (!user.email) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return <FestDashboard user={user} onLogout={handleLogout} />;
}
