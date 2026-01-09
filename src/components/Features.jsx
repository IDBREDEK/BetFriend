import {
  BarChart3,
  TrendingUp,
  Bell,
  PieChart,
  Lock,
  Smartphone,
  Zap,
  Target
} from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: 'Smart Analytics',
    description: 'Deep dive into your betting patterns with advanced charts and metrics.',
    color: 'primary',
  },
  {
    icon: TrendingUp,
    title: 'Performance Tracking',
    description: 'Monitor your ROI, win rate, and profit trends over time.',
    color: 'accent',
  },
  {
    icon: Bell,
    title: 'Live Alerts',
    description: 'Get notified about odds changes, results, and opportunities.',
    color: 'yellow',
  },
  {
    icon: PieChart,
    title: 'Portfolio View',
    description: 'See your complete betting portfolio at a glance.',
    color: 'blue',
  },
  {
    icon: Lock,
    title: 'Bank Security',
    description: 'Your data is encrypted and protected with top-tier security.',
    color: 'green',
  },
  {
    icon: Smartphone,
    title: 'Mobile First',
    description: 'Track your bets anywhere with our responsive design.',
    color: 'pink',
  },
  {
    icon: Zap,
    title: 'Real-time Sync',
    description: 'Instant updates across all your devices seamlessly.',
    color: 'orange',
  },
  {
    icon: Target,
    title: 'Goal Setting',
    description: 'Set targets and track your progress towards them.',
    color: 'cyan',
  },
];

const colorClasses = {
  primary: 'from-primary-500/20 to-primary-500/5 text-primary-400 border-primary-500/20',
  accent: 'from-accent-500/20 to-accent-500/5 text-accent-400 border-accent-500/20',
  yellow: 'from-yellow-500/20 to-yellow-500/5 text-yellow-400 border-yellow-500/20',
  blue: 'from-blue-500/20 to-blue-500/5 text-blue-400 border-blue-500/20',
  green: 'from-green-500/20 to-green-500/5 text-green-400 border-green-500/20',
  pink: 'from-pink-500/20 to-pink-500/5 text-pink-400 border-pink-500/20',
  orange: 'from-orange-500/20 to-orange-500/5 text-orange-400 border-orange-500/20',
  cyan: 'from-cyan-500/20 to-cyan-500/5 text-cyan-400 border-cyan-500/20',
};

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Everything You Need to{' '}
            <span className="text-gradient-static">Win Big</span>
          </h2>
          <p className="text-lg text-dark-400 max-w-2xl mx-auto">
            Powerful features designed to help you track, analyze, and improve your betting strategy.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group card p-6 hover:shadow-card-hover transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[feature.color]} border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-dark-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
