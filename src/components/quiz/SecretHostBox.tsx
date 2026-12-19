"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { KeyRound, Loader2, Lock } from "lucide-react";

interface SecretHostBoxProps {
  onClaimHost: (pin: string) => Promise<{
    ok: boolean;
    locked?: boolean;
    error?: string;
  }>;
}

export function SecretHostBox({ onClaimHost }: SecretHostBoxProps) {
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim() || loading) return;
    setLoading(true);
    setMessage(null);

    try {
      const res = await onClaimHost(pin.trim());
      if (!res.ok) {
        if (res.locked) {
          setMessage("Aktif bir sunucu zaten bağlı");
        } else {
          setMessage(res.error || "Hatalı şifre");
          setShakeKey((k) => k + 1);
          setPin("");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      key={shakeKey}
      animate={shakeKey > 0 ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed bottom-4 right-4 z-40 rounded-2xl border border-pine-border bg-pine/95 p-2.5 shadow-2xl backdrop-blur-md"
    >
      <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-pine-light text-linen/60"
          title="Sunucu (Host) Girişi"
        >
          <Lock className="h-3.5 w-3.5" />
        </div>
        <input
          type="password"
          value={pin}
          onChange={(e) => {
            setPin(e.target.value);
            if (message) setMessage(null);
          }}
          placeholder="PIN"
          aria-label="Sunucu şifresi"
          className="h-8 w-24 rounded-xl border border-pine-border bg-pine-light px-2.5 font-mono text-xs text-linen placeholder:text-linen/35 focus:border-melon focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !pin.trim()}
          className="flex h-8 items-center justify-center rounded-xl bg-melon px-2.5 text-pine font-semibold transition-colors hover:bg-[#e8ae3d] disabled:opacity-45"
          title="Sunucu olarak bağlan"
          aria-label="Giriş"
        >
          {loading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <KeyRound className="h-3.5 w-3.5" />
          )}
        </button>
      </form>
      {message && (
        <p className="mt-1.5 px-1 text-[11px] font-medium text-melon">
          {message}
        </p>
      )}
    </motion.div>
  );
}
