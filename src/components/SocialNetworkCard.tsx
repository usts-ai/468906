import { motion } from 'framer-motion';
import type { LucideProps } from 'lucide-react';

interface SocialNetworkCardProps {
  icon: React.ComponentType<LucideProps>;
  name: string;
  posts: number;
  engagement: string;
  color: string;
  isConnected: boolean;
  delay?: number;
}

const SocialNetworkCard = ({ 
  icon: Icon, 
  name, 
  posts, 
  engagement, 
  color, 
  isConnected, 
  delay = 0 
}: SocialNetworkCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.05, rotate: 1 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20 hover:border-white/40 transition-all relative overflow-hidden group"
    >
      <motion.div
        className={`absolute inset-0 ${color} opacity-0 group-hover:opacity-10 transition-opacity`}
      />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}
          >
            <Icon className="w-6 h-6 text-white" />
          </motion.div>
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.2 }}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              isConnected
                ? 'bg-green-500/20 text-green-300'
                : 'bg-red-500/20 text-red-300'
            }`}
          >
            {isConnected ? 'Connect?' : 'D?connect?'}
          </motion.span>
        </div>
        
        <h3 className="text-white font-semibold text-lg mb-3">{name}</h3>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-white/70 text-sm">Publications</span>
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.3 }}
              className="text-white font-semibold"
            >
              {posts}
            </motion.span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/70 text-sm">Engagement</span>
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.4 }}
              className="text-white font-semibold"
            >
              {engagement}
            </motion.span>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full mt-4 py-2 rounded-lg font-medium transition-all ${
            isConnected
              ? 'bg-white/20 hover:bg-white/30 text-white'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
          }`}
        >
          {isConnected ? 'G?rer' : 'Connecter'}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SocialNetworkCard;
