import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const openCalendly = () => {
    window.open('https://calendly.com/vhaddad-public-partner/30min', '_blank');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pink-500 via-purple-500 to-blue-600 pt-20 pb-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          <div className="inline-block animate-bounce mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 text-white text-sm font-medium border border-white/30">
              ✨ Diagnostic gratuit en 15 minutes
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Transformez vos projets<br />
            <span className="bg-gradient-to-r from-yellow-200 to-orange-200 bg-clip-text text-transparent">
              associatifs en succès
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-3xl mx-auto leading-relaxed">
            grâce aux financements européens et au mécénat privé
          </p>

          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            En seulement 15 minutes, découvrez les subventions et mécènes qui peuvent booster votre association.
            <span className="font-semibold text-white"> C'est gratuit, rapide et concret.</span>
          </p>

          <button
            onClick={openCalendly}
            className="group inline-flex items-center gap-3 bg-white text-purple-600 px-8 py-5 rounded-full text-lg font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transform transition-all duration-300 hover:bg-yellow-300"
          >
            Je réserve mon diagnostic gratuit
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="mt-8 flex flex-wrap justify-center gap-8 text-white/90 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">✓</div>
              Sans engagement
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">✓</div>
              100% gratuit
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">✓</div>
              Résultats immédiats
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
