import { motion } from 'framer-motion';
import { TrendingUp, Heart, MessageCircle, Share2 } from 'lucide-react';

interface Activity {
  id: number;
  platform: string;
  action: string;
  time: string;
  engagement: number;
  type: 'like' | 'comment' | 'share' | 'view';
  color: string;
}

const activities: Activity[] = [
  { id: 1, platform: 'Instagram', action: 'Nouvelle publication aim?e 24 fois', time: 'Il y a 5 min', engagement: 24, type: 'like', color: 'bg-pink-500' },
  { id: 2, platform: 'Facebook', action: '12 nouveaux commentaires', time: 'Il y a 12 min', engagement: 12, type: 'comment', color: 'bg-blue-600' },
  { id: 3, platform: 'TikTok', action: 'Vid?o partag?e 45 fois', time: 'Il y a 23 min', engagement: 45, type: 'share', color: 'bg-red-500' },
  { id: 4, platform: 'Twitter', action: '156 nouvelles vues sur votre tweet', time: 'Il y a 1h', engagement: 156, type: 'view', color: 'bg-sky-500' },
  { id: 5, platform: 'LinkedIn', action: '8 r?actions professionnelles', time: 'Il y a 2h', engagement: 8, type: 'like', color: 'bg-blue-700' },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'like':
      return Heart;
    case 'comment':
      return MessageCircle;
    case 'share':
      return Share2;
    default:
      return TrendingUp;
  }
};

const RecentActivity = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
    >
      <div className="mb-6">
        <h3 className="text-white text-xl font-bold mb-2">Activit? R?cente</h3>
        <p className="text-white/70 text-sm">Derni?res interactions sur vos r?seaux</p>
      </div>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity, index) => {
          const Icon = getIcon(activity.type);
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.05)' }}
              className="flex items-start space-x-4 p-3 rounded-xl transition-all cursor-pointer"
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.4 }}
                className={`${activity.color} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}
              >
                <Icon className="w-5 h-5 text-white" />
              </motion.div>
              
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm mb-1">{activity.platform}</p>
                <p className="text-white/70 text-sm truncate">{activity.action}</p>
                <p className="text-white/50 text-xs mt-1">{activity.time}</p>
              </div>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                className="bg-white/10 px-3 py-1 rounded-full"
              >
                <span className="text-white text-sm font-semibold">+{activity.engagement}</span>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RecentActivity;
