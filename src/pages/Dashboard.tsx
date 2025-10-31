import { motion } from 'framer-motion';
import { Users, TrendingUp, Eye, MessageSquare, Facebook, Instagram, Twitter, Youtube, Linkedin, Hash, Video, MessageCircle, Send, Share, Chrome, Music } from 'lucide-react';
import StatCard from '../components/StatCard';
import SocialNetworkCard from '../components/SocialNetworkCard';
import EngagementChart from '../components/EngagementChart';
import RecentActivity from '../components/RecentActivity';

const Dashboard = () => {
  const stats = [
    { icon: Users, title: 'Abonn?s Total', value: '124.5K', change: '+12.5%', isPositive: true, color: 'bg-gradient-to-br from-purple-500 to-purple-700' },
    { icon: TrendingUp, title: 'Engagement', value: '89.2%', change: '+8.3%', isPositive: true, color: 'bg-gradient-to-br from-pink-500 to-pink-700' },
    { icon: Eye, title: 'Vues Total', value: '2.4M', change: '+15.7%', isPositive: true, color: 'bg-gradient-to-br from-blue-500 to-blue-700' },
    { icon: MessageSquare, title: 'Interactions', value: '45.8K', change: '-2.1%', isPositive: false, color: 'bg-gradient-to-br from-indigo-500 to-indigo-700' },
  ];

  const socialNetworks = [
    { icon: Facebook, name: 'Facebook', posts: 245, engagement: '12.5K', color: 'bg-blue-600', isConnected: true },
    { icon: Instagram, name: 'Instagram', posts: 189, engagement: '24.8K', color: 'bg-gradient-to-br from-purple-500 to-pink-500', isConnected: true },
    { icon: Twitter, name: 'Twitter / X', posts: 567, engagement: '8.2K', color: 'bg-sky-500', isConnected: true },
    { icon: Youtube, name: 'YouTube', posts: 42, engagement: '156K', color: 'bg-red-600', isConnected: true },
    { icon: Linkedin, name: 'LinkedIn', posts: 78, engagement: '5.6K', color: 'bg-blue-700', isConnected: true },
    { icon: Video, name: 'TikTok', posts: 134, engagement: '89.3K', color: 'bg-gradient-to-br from-cyan-400 to-pink-500', isConnected: true },
    { icon: MessageCircle, name: 'WhatsApp', posts: 0, engagement: '0', color: 'bg-green-500', isConnected: false },
    { icon: Send, name: 'Telegram', posts: 56, engagement: '3.4K', color: 'bg-blue-400', isConnected: true },
    { icon: Hash, name: 'Snapchat', posts: 98, engagement: '12.1K', color: 'bg-yellow-400', isConnected: true },
    { icon: Share, name: 'Pinterest', posts: 223, engagement: '18.7K', color: 'bg-red-500', isConnected: true },
    { icon: MessageSquare, name: 'Reddit', posts: 145, engagement: '6.8K', color: 'bg-orange-600', isConnected: true },
    { icon: Chrome, name: 'Google Business', posts: 67, engagement: '4.2K', color: 'bg-gradient-to-br from-blue-500 to-red-500', isConnected: true },
    { icon: Music, name: 'Bluesky', posts: 0, engagement: '0', color: 'bg-blue-500', isConnected: false },
  ];

  return (
    <div className="min-h-screen">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">
            Tableau de Bord
          </h1>
          <p className="text-white/70 text-lg">
            G?rez tous vos r?seaux sociaux depuis une interface unique
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.title} {...stat} delay={index * 0.1} />
          ))}
        </div>

        <div className="mb-8">
          <EngagementChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <h2 className="text-white text-2xl font-bold mb-2">Vos R?seaux Sociaux</h2>
              <p className="text-white/70">Connectez et g?rez vos 13 plateformes</p>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {socialNetworks.map((network, index) => (
                <SocialNetworkCard 
                  key={network.name} 
                  {...network} 
                  delay={index * 0.05} 
                />
              ))}
            </div>
          </div>
          
          <div>
            <RecentActivity />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl p-8 border border-white/20 text-center"
        >
          <motion.h2
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-white text-3xl font-bold mb-4"
          >
            Pr?t ? optimiser votre pr?sence sociale ?
          </motion.h2>
          <p className="text-white/80 text-lg mb-6 max-w-2xl mx-auto">
            Programmez vos publications, analysez vos performances et d?veloppez votre audience sur les 13 r?seaux sociaux les plus populaires.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            Cr?er une Publication
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
