import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { RiStore3Line, RiArrowLeftLine } from "react-icons/ri";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-card-green">
          <RiStore3Line className="text-white text-3xl" />
        </div>
        <h1 className="font-display text-6xl font-extrabold text-brand-primary mb-4">404</h1>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Page Not Found</h2>
        <p className="text-slate-500 mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link to="/" className="btn-primary py-3 px-8 text-base inline-flex items-center gap-2">
          <RiArrowLeftLine size={18} />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
