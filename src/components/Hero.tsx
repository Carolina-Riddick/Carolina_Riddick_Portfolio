import { Brain, Code, Activity, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTE4IDBjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6IiBzdHJva2U9IiMyYTJjM2IiIG9wYWNpdHk9IjAuMiIvPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-32 text-center z-10">
        <div className="mb-8 flex justify-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-lg backdrop-blur-sm border border-emerald-500/20 animate-pulse">
            <Brain className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="p-3 bg-blue-500/10 rounded-lg backdrop-blur-sm border border-blue-500/20 animate-pulse" style={{ animationDelay: '0.2s' }}>
            <Code className="w-8 h-8 text-blue-400" />
          </div>
          <div className="p-3 bg-rose-500/10 rounded-lg backdrop-blur-sm border border-rose-500/20 animate-pulse" style={{ animationDelay: '0.4s' }}>
            <Activity className="w-8 h-8 text-rose-400" />
          </div>
          <div className="p-3 bg-amber-500/10 rounded-lg backdrop-blur-sm border border-amber-500/20 animate-pulse" style={{ animationDelay: '0.6s' }}>
            <TrendingUp className="w-8 h-8 text-amber-400" />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-blue-400 to-rose-400">
          Carolina Riddick
        </h1>

        <p className="text-2xl md:text-3xl text-slate-300 mb-4 font-light">
          Physiotherapist × Full Stack Developer
        </p>

        <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
          Bridging healthcare and technology through innovative solutions in neuroscience,
          bionic prosthetics, VR rehabilitation, and sports data analytics
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <span className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full text-sm border border-slate-700 text-slate-300 hover:border-emerald-500/50 transition-colors">
            .NET & C#
          </span>
          <span className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full text-sm border border-slate-700 text-slate-300 hover:border-blue-500/50 transition-colors">
            React & TypeScript
          </span>
          <span className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full text-sm border border-slate-700 text-slate-300 hover:border-rose-500/50 transition-colors">
            Unity & VR
          </span>
          <span className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full text-sm border border-slate-700 text-slate-300 hover:border-amber-500/50 transition-colors">
            Python & ML
          </span>
          <span className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full text-sm border border-slate-700 text-slate-300 hover:border-emerald-500/50 transition-colors">
            Data Analytics
          </span>
        </div>

        <div className="flex justify-center gap-6">
          <a
            href="#projects"
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-all hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/50"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium border border-slate-700 hover:border-emerald-500/50 transition-all"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-600 rounded-full p-1">
          <div className="w-1.5 h-3 bg-slate-600 rounded-full mx-auto"></div>
        </div>
      </div>
    </section>
  );
}