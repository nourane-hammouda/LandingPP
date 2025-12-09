import { Calendar, Search, Gift } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      number: '1',
      icon: Calendar,
      title: 'Réservez votre créneau',
      description: 'Nous analysons votre projet et vos besoins',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      number: '2',
      icon: Search,
      title: 'Nous analysons votre projet et vos besoins',
      description: 'Notre expert étudie votre situation et identifie les meilleures opportunités',
      color: 'from-purple-500 to-pink-500'
    },
    {
      number: '3',
      icon: Gift,
      title: 'Vous recevez les financements',
      description: 'Vous recevez les financements européens et mécènes privés adaptés',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Simple et rapide
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Votre financement en 3 étapes simples
          </h2>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/3 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-orange-200 transform -translate-y-1/2"></div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-gray-100">
                    <div className="flex flex-col items-center text-center">
                      <div className={`relative w-20 h-20 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center mb-6 shadow-lg`}>
                        <Icon className="w-10 h-10 text-white" />
                        <div className="absolute -top-2 -right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-gray-100">
                          <span className="text-xl font-bold text-gray-900">{step.number}</span>
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        {step.title}
                      </h3>

                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-xl text-gray-600 mb-2">C'est aussi simple que ça !</p>
          <p className="text-lg text-gray-500">Aucune compétence technique requise, nous nous occupons de tout.</p>
        </div>
      </div>
    </section>
  );
}
