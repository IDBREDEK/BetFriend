import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  Award,
  Percent,
  DollarSign
} from 'lucide-react';

const monthlyData = [
  { month: 'Jan', profit: 420, bets: 45 },
  { month: 'Feb', profit: -180, bets: 38 },
  { month: 'Mar', profit: 890, bets: 52 },
  { month: 'Apr', profit: 340, bets: 41 },
  { month: 'May', profit: 1200, bets: 67 },
  { month: 'Jun', profit: -90, bets: 35 },
];

const sportBreakdown = [
  { sport: 'Basketball', wins: 45, losses: 23, roi: 14.2, color: 'bg-orange-500' },
  { sport: 'Football', wins: 38, losses: 19, roi: 12.8, color: 'bg-green-500' },
  { sport: 'Soccer', wins: 52, losses: 34, roi: 8.4, color: 'bg-blue-500' },
  { sport: 'Tennis', wins: 28, losses: 15, roi: 15.6, color: 'bg-yellow-500' },
  { sport: 'MMA', wins: 18, losses: 12, roi: 11.2, color: 'bg-red-500' },
];

const insights = [
  {
    title: 'Best Performing Sport',
    value: 'Tennis',
    subtitle: '15.6% ROI',
    icon: Award,
    color: 'primary',
  },
  {
    title: 'Most Profitable Month',
    value: 'May',
    subtitle: '+$1,200',
    icon: Calendar,
    color: 'accent',
  },
  {
    title: 'Average Stake',
    value: '$87',
    subtitle: 'per bet',
    icon: DollarSign,
    color: 'blue',
  },
  {
    title: 'Overall ROI',
    value: '12.4%',
    subtitle: 'above average',
    icon: Percent,
    color: 'green',
  },
];

export default function Analytics() {
  const [activeTab, setActiveTab] = useState('overview');
  const maxProfit = Math.max(...monthlyData.map(d => Math.abs(d.profit)));

  return (
    <section id="analytics" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Deep Analytics & <span className="text-gradient-static">Insights</span>
          </h2>
          <p className="text-lg text-dark-400 max-w-2xl mx-auto">
            Understand your betting patterns and make smarter decisions with powerful analytics.
          </p>
        </div>

        {/* Insights Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {insights.map((insight, index) => (
            <div key={index} className="stat-card">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                insight.color === 'primary' ? 'bg-primary-500/10 text-primary-400' :
                insight.color === 'accent' ? 'bg-accent-500/10 text-accent-400' :
                insight.color === 'blue' ? 'bg-blue-500/10 text-blue-400' :
                'bg-green-500/10 text-green-400'
              }`}>
                <insight.icon className="w-6 h-6" />
              </div>
              <div className="text-sm text-dark-400 mb-1">{insight.title}</div>
              <div className="text-2xl font-bold text-white">{insight.value}</div>
              <div className="text-sm text-dark-500">{insight.subtitle}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Monthly Performance Chart */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Monthly Performance</h3>
            <div className="space-y-4">
              {monthlyData.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <span className="w-8 text-sm font-medium text-dark-400">{data.month}</span>
                  <div className="flex-1 h-8 bg-dark-800 rounded-lg overflow-hidden relative">
                    <div
                      className={`h-full rounded-lg transition-all duration-500 ${
                        data.profit >= 0 ? 'bg-gradient-to-r from-primary-500 to-primary-400' : 'bg-gradient-to-r from-red-500 to-red-400'
                      }`}
                      style={{ width: `${(Math.abs(data.profit) / maxProfit) * 100}%` }}
                    ></div>
                  </div>
                  <span className={`w-20 text-right text-sm font-medium ${
                    data.profit >= 0 ? 'text-primary-400' : 'text-red-400'
                  }`}>
                    {data.profit >= 0 ? '+' : ''}${data.profit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sport Breakdown */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Performance by Sport</h3>
            <div className="space-y-4">
              {sportBreakdown.map((sport, index) => {
                const total = sport.wins + sport.losses;
                const winRate = ((sport.wins / total) * 100).toFixed(0);

                return (
                  <div key={index} className="p-4 bg-dark-800/50 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${sport.color}`}></div>
                        <span className="font-medium text-white">{sport.sport}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${sport.roi >= 10 ? 'text-primary-400' : 'text-dark-400'}`}>
                          {sport.roi}% ROI
                        </span>
                        {sport.roi >= 10 ? (
                          <TrendingUp className="w-4 h-4 text-primary-400" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-dark-500" />
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary-500 rounded-full"
                          style={{ width: `${winRate}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-dark-400">
                        {sport.wins}W - {sport.losses}L
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pro Tip */}
        <div className="mt-12 card p-6 bg-gradient-to-r from-primary-500/10 to-accent-500/10 border-primary-500/20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center flex-shrink-0">
              <Award className="w-6 h-6 text-primary-400" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-white mb-1">Pro Tip</h4>
              <p className="text-dark-400">
                Based on your data, Tennis bets have your highest ROI. Consider allocating more of your bankroll to this sport to maximize returns.
              </p>
            </div>
            <button className="btn-primary whitespace-nowrap">
              View Details
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
