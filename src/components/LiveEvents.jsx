import { useState } from 'react';
import {
  Clock,
  Star,
  TrendingUp,
  ChevronRight,
  Flame
} from 'lucide-react';

const sports = ['All', 'Football', 'Basketball', 'Tennis', 'Soccer', 'MMA'];

const events = [
  {
    id: 1,
    sport: 'Basketball',
    league: 'NBA',
    status: 'live',
    time: 'Q3 8:42',
    homeTeam: 'Los Angeles Lakers',
    awayTeam: 'Boston Celtics',
    homeScore: 78,
    awayScore: 82,
    homeOdds: '+135',
    awayOdds: '-155',
    isHot: true,
  },
  {
    id: 2,
    sport: 'Soccer',
    league: 'Premier League',
    status: 'live',
    time: "62'",
    homeTeam: 'Manchester United',
    awayTeam: 'Arsenal',
    homeScore: 1,
    awayScore: 1,
    homeOdds: '+180',
    awayOdds: '+165',
    isHot: false,
  },
  {
    id: 3,
    sport: 'Football',
    league: 'NFL',
    status: 'upcoming',
    time: 'Starts in 2h',
    homeTeam: 'Kansas City Chiefs',
    awayTeam: 'Buffalo Bills',
    homeScore: null,
    awayScore: null,
    homeOdds: '-120',
    awayOdds: '+100',
    isHot: true,
  },
  {
    id: 4,
    sport: 'Tennis',
    league: 'ATP Finals',
    status: 'live',
    time: 'Set 2',
    homeTeam: 'Novak Djokovic',
    awayTeam: 'Carlos Alcaraz',
    homeScore: '6-4, 3-2',
    awayScore: '4-6, 2-3',
    homeOdds: '-180',
    awayOdds: '+150',
    isHot: false,
  },
  {
    id: 5,
    sport: 'MMA',
    league: 'UFC 300',
    status: 'upcoming',
    time: 'Tomorrow 10PM',
    homeTeam: 'Alex Pereira',
    awayTeam: 'Jamahal Hill',
    homeScore: null,
    awayScore: null,
    homeOdds: '-200',
    awayOdds: '+170',
    isHot: true,
  },
];

export default function LiveEvents() {
  const [activeSport, setActiveSport] = useState('All');
  const [favorites, setFavorites] = useState([1, 3]);

  const filteredEvents = activeSport === 'All'
    ? events
    : events.filter(e => e.sport === activeSport);

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <section id="events" className="py-24 bg-dark-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Live & Upcoming Events
            </h2>
            <p className="text-dark-400">
              Find the best odds and place your bets
            </p>
          </div>
        </div>

        {/* Sport Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {sports.map((sport) => (
            <button
              key={sport}
              onClick={() => setActiveSport(sport)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeSport === sport
                  ? 'bg-primary-500 text-white'
                  : 'bg-dark-800/50 text-dark-400 hover:text-dark-100 hover:bg-dark-700/50'
              }`}
            >
              {sport}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="card p-6 hover:shadow-card-hover transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-dark-400 bg-dark-800 px-2 py-1 rounded">
                    {event.league}
                  </span>
                  {event.status === 'live' ? (
                    <span className="flex items-center gap-1.5 text-xs font-medium text-red-400 bg-red-500/10 px-2 py-1 rounded">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                      LIVE
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs font-medium text-dark-400">
                      <Clock className="w-3 h-3" />
                      {event.time}
                    </span>
                  )}
                  {event.isHot && (
                    <span className="flex items-center gap-1 text-xs font-medium text-orange-400">
                      <Flame className="w-3 h-3" />
                      Hot
                    </span>
                  )}
                </div>
                <button
                  onClick={() => toggleFavorite(event.id)}
                  className="p-1.5 rounded-lg hover:bg-dark-800 transition-colors"
                >
                  <Star
                    className={`w-5 h-5 ${
                      favorites.includes(event.id)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-dark-500'
                    }`}
                  />
                </button>
              </div>

              {/* Teams */}
              <div className="space-y-3 mb-4">
                {/* Home Team */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center text-lg font-bold text-dark-300">
                      {event.homeTeam.charAt(0)}
                    </div>
                    <span className="font-medium text-white">{event.homeTeam}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    {event.homeScore !== null && (
                      <span className="text-xl font-bold text-white">{event.homeScore}</span>
                    )}
                    <button className="px-4 py-2 bg-dark-800 hover:bg-dark-700 rounded-lg font-mono font-medium text-primary-400 transition-colors">
                      {event.homeOdds}
                    </button>
                  </div>
                </div>

                {/* Away Team */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center text-lg font-bold text-dark-300">
                      {event.awayTeam.charAt(0)}
                    </div>
                    <span className="font-medium text-white">{event.awayTeam}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    {event.awayScore !== null && (
                      <span className="text-xl font-bold text-white">{event.awayScore}</span>
                    )}
                    <button className="px-4 py-2 bg-dark-800 hover:bg-dark-700 rounded-lg font-mono font-medium text-primary-400 transition-colors">
                      {event.awayOdds}
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-dark-800">
                <div className="flex items-center gap-2 text-sm text-dark-400">
                  <TrendingUp className="w-4 h-4" />
                  <span>+5% odds movement</span>
                </div>
                <button className="flex items-center gap-1 text-sm font-medium text-primary-400 hover:text-primary-300">
                  View all markets
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
