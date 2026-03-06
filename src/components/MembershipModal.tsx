import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Loader2 } from 'lucide-react';
import { translations, Language } from '../i18n';
import { User } from '../types';

interface MembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onUpdateUser: (user: User) => void;
  lang: Language;
}

export default function MembershipModal({ isOpen, onClose, user, onUpdateUser, lang }: MembershipModalProps) {
  const t = translations[lang].membership;
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleUpgrade = async (plan: string) => {
    if (!user) return;
    setIsLoading(plan);
    try {
      const response = await fetch('/api/membership/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, plan }),
      });

      if (response.ok) {
        const data = await response.json();
        onUpdateUser(data.user);
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          onClose();
        }, 2000);
      }
    } catch (err) {
      console.error('Upgrade failed:', err);
    } finally {
      setIsLoading(null);
    }
  };

  const plans = [
    { id: 'free', ...t.plans.free },
    { id: 'pro', ...t.plans.pro },
    { id: 'partner', ...t.plans.partner },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl glass-card p-8 shadow-2xl border-white/10"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">{t.title}</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">{t.subtitle}</p>
            </div>

            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4 border border-emerald-500/50">
                  <Check className="text-emerald-500" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{t.upgradeSuccess}</h3>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => {
                  const isCurrent = user?.membership_type === plan.id;
                  return (
                    <div
                      key={plan.id}
                      className={`relative p-6 rounded-2xl border transition-all ${
                        isCurrent
                          ? 'bg-blue-600/10 border-blue-500/50'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                    >
                      {isCurrent && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-blue-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full">
                          {t.currentPlan}
                        </div>
                      )}
                      <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-3xl font-bold text-white">{plan.price}</span>
                      </div>
                      <p className="text-sm text-slate-400 mb-8 min-h-[40px]">{plan.desc}</p>
                      <button
                        onClick={() => handleUpgrade(plan.id)}
                        disabled={isCurrent || isLoading !== null}
                        className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                          isCurrent
                            ? 'bg-white/10 text-slate-400 cursor-default'
                            : 'bg-white text-black hover:bg-slate-200'
                        }`}
                      >
                        {isLoading === plan.id ? (
                          <Loader2 className="animate-spin" size={20} />
                        ) : isCurrent ? (
                          t.currentPlan
                        ) : (
                          t.joinNow
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
