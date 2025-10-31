import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Jan', Facebook: 4000, Instagram: 2400, Twitter: 2400, TikTok: 3200 },
  { name: 'F?v', Facebook: 3000, Instagram: 1398, Twitter: 2210, TikTok: 3800 },
  { name: 'Mar', Facebook: 2000, Instagram: 9800, Twitter: 2290, TikTok: 4200 },
  { name: 'Avr', Facebook: 2780, Instagram: 3908, Twitter: 2000, TikTok: 3900 },
  { name: 'Mai', Facebook: 1890, Instagram: 4800, Twitter: 2181, TikTok: 4500 },
  { name: 'Juin', Facebook: 2390, Instagram: 3800, Twitter: 2500, TikTok: 4800 },
  { name: 'Juil', Facebook: 3490, Instagram: 4300, Twitter: 2100, TikTok: 5200 },
];

const EngagementChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
    >
      <div className="mb-6">
        <h3 className="text-white text-xl font-bold mb-2">Engagement par R?seau</h3>
        <p className="text-white/70 text-sm">?volution mensuelle des interactions</p>
      </div>
      
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorFacebook" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1877F2" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#1877F2" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorInstagram" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#E4405F" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#E4405F" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorTwitter" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1DA1F2" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#1DA1F2" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorTikTok" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FF0050" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#FF0050" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="name" stroke="rgba(255,255,255,0.7)" />
          <YAxis stroke="rgba(255,255,255,0.7)" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(0,0,0,0.8)', 
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Legend />
          <Area 
            type="monotone" 
            dataKey="Facebook" 
            stroke="#1877F2" 
            fillOpacity={1} 
            fill="url(#colorFacebook)" 
          />
          <Area 
            type="monotone" 
            dataKey="Instagram" 
            stroke="#E4405F" 
            fillOpacity={1} 
            fill="url(#colorInstagram)" 
          />
          <Area 
            type="monotone" 
            dataKey="Twitter" 
            stroke="#1DA1F2" 
            fillOpacity={1} 
            fill="url(#colorTwitter)" 
          />
          <Area 
            type="monotone" 
            dataKey="TikTok" 
            stroke="#FF0050" 
            fillOpacity={1} 
            fill="url(#colorTikTok)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default EngagementChart;
