"use client";

interface LoginModalProps {
  onSwitchToRegister: () => void;
  onClose: () => void;
}

export default function LoginModal({ onSwitchToRegister }: LoginModalProps) {
  return (
    <div>
      <h2>Login</h2>

      <button type="button" onClick={onSwitchToRegister}>
        Don&apos;t have an account? Sign Up
      </button>
    </div>
  );
}
