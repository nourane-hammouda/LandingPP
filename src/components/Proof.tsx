import { Building2, Users, Heart } from 'lucide-react';

export default function Proof() {
  const testimonials = [
   
    {
      name: 'FACE 43',
      icon: Users,
      amount: '100 000 €',
      project: 'Obtention d\'un FSE',
      quote: 'Même si nous avions déjà mobilisé des subventions publiques et européennes, notre projet n\'exploitait pas toutes les opportunités disponibles. Grâce à l\'étude, nous avons pu obtenir des financements supplémentaires et faire appel au cabinet Public PARTNER pour le concrétiser.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'ADSEA 63',
      icon: Heart,
      amount: '50 000 €',
      project: 'Projet européen - inclusion sociale',
      quote: 'Nous avions un beau projet d\'inclusion des personnes en situation de handicap, mais manquions de temps et de financements. Grâce au diagnostic, nous avons obtenu plus de 50 000 € et pu le lancer rapidement.',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            ✓ Résultats prouvés
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Elles nous font déjà confiance
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            const Icon = testimonial.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-14 h-14 bg-gradient-to-br ${testimonial.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-gray-500">{testimonial.project}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className={`inline-block bg-gradient-to-r ${testimonial.color} text-white px-4 py-2 rounded-full font-bold text-lg`}>
                    + {testimonial.amount}
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
