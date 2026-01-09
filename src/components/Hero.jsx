import { ArrowRight, Sparkles, TrendingUp, Shield, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-hero-pattern opacity-50"></div>
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>

      {/* Floating Elements */}
      <div className="absolute top-1/3 left-1/4 animate-float">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 backdrop-blur-xl border border-dark-800 flex items-center justify-center">
          <TrendingUp className="w-8 h-8 text-primary-400" />
        </div>
      </div>
      <div className="absolute top-1/2 right-1/4 animate-float delay-500">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-500/20 to-primary-500/20 backdrop-blur-xl border border-dark-800 flex items-center justify-center">
          <Shield className="w-7 h-7 text-accent-400" />
        </div>
      </div>
      <div className="absolute bottom-1/3 left-1/3 animate-float delay-1000">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 backdrop-blur-xl border border-dark-800 flex items-center justify-center">
          <Zap className="w-6 h-6 text-yellow-400" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800/50 border border-dark-700 backdrop-blur-sm mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-primary-400" />
          <span className="text-sm font-medium text-dark-200">New: AI-powered bet analysis</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-slide-up">
          <span className="text-white">Track Smarter.</span>
          <br />
          <span className="text-gradient">Win More.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-dark-400 max-w-2xl mx-auto mb-10 animate-slide-up delay-100">
          Your intelligent companion for sports betting. Track your bets, analyze your performance,
          and make data-driven decisions with powerful insights.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-200">
          <button className="btn-primary group">
            Get Started Free
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="btn-secondary">
            Watch Demo
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 animate-fade-in delay-500">
          {[
            { value: '50K+', label: 'Active Users' },
            { value: '$2M+', label: 'Bets Tracked' },
            { value: '85%', label: 'Success Rate' },
            { value: '4.9', label: 'App Rating' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-dark-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-dark-700 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-dark-500 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
