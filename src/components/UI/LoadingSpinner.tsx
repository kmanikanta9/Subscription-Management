import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-netflix-dark">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="bg-netflix-red p-4 rounded-full"
      >
        <Play className="h-8 w-8 text-white fill-current" />
      </motion.div>
    </div>
  );
};

export default LoadingSpinner;