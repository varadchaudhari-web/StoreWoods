import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FiX, FiLock, FiShield, FiTrendingUp, FiPackage } from "react-icons/fi";
import { RiStore3Line } from "react-icons/ri";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  featureName?: string;
}

const BENEFITS = [
  { icon: FiPackage, title: "Real-time Inventory", description: "Track stock across all warehouses" },
  { icon: FiTrendingUp, title: "Advanced Analytics", description: "AI-powered demand forecasting" },
  { icon: FiShield, title: "Role-based Access", description: "Granular permission control" },
];

export default function AuthModal({ isOpen, onClose, featureName }: AuthModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            className="relative w-full max-w-md max-h-[90vh] overflow-y-auto scrollbar-thin"
            style={{
              background: "rgba(255,255,255,0.96)",
              backdropFilter: "blur(24px)",
              borderRadius: "24px",
              border: "1px solid rgba(255,255,255,0.8)",
              boxShadow: "0 32px 80px rgba(0,0,0,0.24)",
            }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-slate-500 transition-colors"
            >
              <FiX size={16} />
            </button>

            <div className="p-8">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-card-green">
                  <RiStore3Line className="text-white text-2xl" />
                </div>
                <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-3 py-1 mb-3">
                  <FiLock className="text-amber-600" size={12} />
                  <span className="text-amber-700 text-xs font-semibold">Authentication Required</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                  {featureName ? `Access ${featureName}` : "Sign In to Continue"}
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {featureName
                    ? `This feature requires an active StoreWoods account. Sign in or create a free account to access ${featureName} and all platform features.`
                    : "You need to sign in to access the StoreWoods dashboard and management tools."}
                </p>
              </div>

              {/* Benefits */}
              <div className="space-y-3 mb-8">
                {BENEFITS.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-3 p-3 bg-forest-50 rounded-xl">
                    <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="text-white" size={14} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">{benefit.title}</div>
                      <div className="text-xs text-slate-500">{benefit.description}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3">
                <Link
                  to="/login"
                  onClick={onClose}
                  className="btn-primary justify-center py-3 text-base rounded-xl"
                >
                  Sign In to StoreWoods
                </Link>
                <Link
                  to="/signup"
                  onClick={onClose}
                  className="btn-secondary justify-center py-3 text-base rounded-xl"
                >
                  Create Free Account
                </Link>
              </div>

              <p className="text-center text-xs text-slate-400 mt-4">
                Free 14-day trial. No credit card required.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
