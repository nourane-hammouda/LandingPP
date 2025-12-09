import { Clock, CheckSquare, Target, TrendingUp, ArrowRight } from 'lucide-react';

export default function Benefits() {
  const openCalendly = () => {
    window.open('https://calendly.com/vhaddad-public-partner/30min', '_blank');
  };

  const benefits = [
    {
      icon: Clock,
      title: 'Subventions sur-mesure',
      description: 'Les fonds européens et le mécénat privé adaptés à VOTRE projet.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: CheckSquare,
      title: 'Feuille de route claire et actionnable',
      description: 'Vous recevez un plan simple avec : les dispositifs, montants, critères et deadlines.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Target,
      title: 'Maximisez vos chances de succès',
      description: 'Vos dossiers sont préparés par un expert : plus de chances d\'obtenir vos financements.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: TrendingUp,
      title: 'Temps minimal, impact maximal',
      description: '15 minutes suffisent pour transformer vos projets en résultats concrets.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Pourquoi réserver ce diagnostic ?
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            En 15 minutes, voici ce que vous obtenez
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={openCalendly}
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-full text-lg font-bold shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
          >
            Je veux savoir ce que mon asso peut obtenir
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
