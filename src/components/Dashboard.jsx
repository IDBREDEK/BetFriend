import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Trophy,
  Activity
} from 'lucide-react';

const stats = [
  {
    label: 'Total Profit',
    value: '$2,847',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
  },
  {
    label: 'Win Rate',
    value: '67.3%',
    change: '+3.2%',
    trend: 'up',
    icon: Target,
  },
  {
    label: 'Active Bets',
    value: '12',
    change: '4 pending',
    trend: 'neutral',
    icon: Activity,
  },
  {
    label: 'Best Streak',
    value: '8',
    change: 'wins in a row',
    trend: 'up',
    icon: Trophy,
  },
];

const recentBets = [
  {
    id: 1,
    event: 'Lakers vs Celtics',
    type: 'Moneyline',
    pick: 'Lakers',
    odds: '+150',
    stake: '$100',
    status: 'won',
    profit: '+$150',
  },
  {
    id: 2,
    event: 'Man United vs Arsenal',
    type: 'Over/Under',
    pick: 'Over 2.5',
    odds: '-110',
    stake: '$50',
    status: 'pending',
    profit: '-',
  },
  {
    id: 3,
    event: 'Patriots vs Bills',
    type: 'Spread',
    pick: 'Patriots +3.5',
    odds: '-105',
    stake: '$75',
    status: 'lost',
    profit: '-$75',
  },
  {
    id: 4,
    event: 'Djokovic vs Nadal',
    type: 'Match Winner',
    pick: 'Djokovic',
    odds: '-130',
    stake: '$200',
    status: 'won',
    profit: '+$154',
  },
];

const statusStyles = {
  won: 'badge-success',
  lost: 'badge-danger',
  pending: 'badge-warning',
};

export default function Dashboard() {
  return (
    <section id="dashboard" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Your Dashboard
            </h2>
            <p className="text-dark-400">
              Track your performance at a glance
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex gap-3">
            <select className="input-field max-w-xs text-sm">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>All time</option>
            </select>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  stat.trend === 'up'
                    ? 'bg-primary-500/10 text-primary-400'
                    : stat.trend === 'down'
                    ? 'bg-red-500/10 text-red-400'
                    : 'bg-blue-500/10 text-blue-400'
                }`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                {stat.trend !== 'neutral' && (
                  <div className={`flex items-center gap-1 text-sm ${
                    stat.trend === 'up' ? 'text-primary-400' : 'text-red-400'
                  }`}>
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>{stat.change}</span>
                  </div>
                )}
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-dark-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Recent Bets Table */}
        <div className="card overflow-hidden">
          <div className="p-6 border-b border-dark-800">
            <h3 className="text-lg font-semibold text-white">Recent Bets</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-800">
                  <th className="text-left text-sm font-medium text-dark-400 px-6 py-4">Event</th>
                  <th className="text-left text-sm font-medium text-dark-400 px-6 py-4">Type</th>
                  <th className="text-left text-sm font-medium text-dark-400 px-6 py-4">Pick</th>
                  <th className="text-left text-sm font-medium text-dark-400 px-6 py-4">Odds</th>
                  <th className="text-left text-sm font-medium text-dark-400 px-6 py-4">Stake</th>
                  <th className="text-left text-sm font-medium text-dark-400 px-6 py-4">Status</th>
                  <th className="text-right text-sm font-medium text-dark-400 px-6 py-4">Profit</th>
                </tr>
              </thead>
              <tbody>
                {recentBets.map((bet) => (
                  <tr key={bet.id} className="border-b border-dark-800/50 hover:bg-dark-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-medium text-white">{bet.event}</span>
                    </td>
                    <td className="px-6 py-4 text-dark-300">{bet.type}</td>
                    <td className="px-6 py-4 text-dark-300">{bet.pick}</td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-dark-200">{bet.odds}</span>
                    </td>
                    <td className="px-6 py-4 text-dark-300">{bet.stake}</td>
                    <td className="px-6 py-4">
                      <span className={statusStyles[bet.status]}>
                        {bet.status.charAt(0).toUpperCase() + bet.status.slice(1)}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-right font-medium ${
                      bet.status === 'won' ? 'text-primary-400' :
                      bet.status === 'lost' ? 'text-red-400' : 'text-dark-400'
                    }`}>
                      {bet.profit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-dark-800 text-center">
            <button className="text-sm text-primary-400 hover:text-primary-300 font-medium">
              View All Bets
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
