"use client";

import { useState } from "react";

import RegisterModal from "@/components/RegisterModal/RegisterModal";
import LoginModal from "@/components/LoginModal/LoginModal";

interface AuthModalProps {
  onClose: () => void;
}

export default function AuthModal({ onClose }: AuthModalProps) {
  const [currentView, setCurrentView] = useState<"register" | "login">(
    "register",
  );

  return currentView === "register" ? (
    <RegisterModal onSwitchToLogin={() => setCurrentView("login")} />
  ) : (
    <LoginModal
      onSwitchToRegister={() => setCurrentView("register")}
      onClose={onClose}
    />
  );
}
