"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Delete, Check, Lock } from "lucide-react";
import { useSession } from "@/context/SessionContext";

const PIN_LENGTH = 6;
const CORRECT_PIN = "140314"; // In production, validated server-side

export default function PinLockScreen() {
  const { unlock } = useSession();
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePress = useCallback(
    (digit: string) => {
      if (pin.length >= PIN_LENGTH || success) return;
      const newPin = pin + digit;
      setPin(newPin);
      setError(false);

      if (newPin.length === PIN_LENGTH) {
        if (newPin === CORRECT_PIN) {
          setSuccess(true);
          setTimeout(() => {
            unlock("session-" + Date.now());
          }, 800);
        } else {
          setError(true);
          setTimeout(() => {
            setPin("");
            setError(false);
          }, 600);
        }
      }
    },
    [pin, success, unlock]
  );

  const handleDelete = useCallback(() => {
    setPin((prev) => prev.slice(0, -1));
    setError(false);
  }, []);

  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-3xl">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-violet/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Lock Icon */}
        <motion.div
          animate={success ? { scale: [1, 1.2, 1], rotate: [0, 0, 0] } : error ? { x: [0, -10, 10, -10, 10, 0] } : {}}
          transition={error ? { duration: 0.4 } : { duration: 0.6 }}
          className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-8 ${success
              ? "bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 border border-emerald-500/30"
              : "bg-gradient-to-br from-white/5 to-white/10 border border-white/10"
            }`}
        >
          {success ? (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300 }}>
              <Check className="w-10 h-10 text-emerald-400" />
            </motion.div>
          ) : (
            <Lock className="w-10 h-10 text-text-secondary" />
          )}
        </motion.div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-text-primary mb-2">Wealth Vault</h1>
        <p className="text-sm text-text-muted mb-10">Enter your 6-digit PIN to unlock</p>

        {/* PIN Dots */}
        <motion.div
          animate={error ? { x: [0, -12, 12, -12, 12, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="flex gap-4 mb-12"
        >
          {Array.from({ length: PIN_LENGTH }).map((_, i) => (
            <motion.div
              key={i}
              animate={
                i < pin.length
                  ? { scale: [0.8, 1.2, 1], backgroundColor: error ? "#f43f5e" : success ? "#10b981" : "#60a5fa" }
                  : { scale: 1, backgroundColor: "rgba(255,255,255,0.1)" }
              }
              transition={{ duration: 0.2 }}
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: i < pin.length ? (error ? "#f43f5e" : success ? "#10b981" : "#60a5fa") : "rgba(255,255,255,0.1)" }}
            />
          ))}
        </motion.div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-3 w-72">
          {digits.map((digit, i) => {
            if (digit === "") return <div key={i} />;
            if (digit === "del") {
              return (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleDelete}
                  className="h-16 rounded-2xl flex items-center justify-center text-text-muted hover:text-text-secondary hover:bg-white/5 transition-all"
                >
                  <Delete className="w-6 h-6" />
                </motion.button>
              );
            }
            return (
              <motion.button
                key={i}
                whileTap={{ scale: 0.9, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                onClick={() => handlePress(digit)}
                className="h-16 rounded-2xl bg-white/3 border border-white/5 text-xl font-semibold text-text-primary hover:border-white/10 transition-all"
              >
                {digit}
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
