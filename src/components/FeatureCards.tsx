import { Video, Music, MessageCircle } from 'lucide-react';
import { Card } from './ui/card';

export default function FeatureCards() {
  const features = [
    {
      icon: <Video className="w-6 h-6 text-pink-500" />,
      title: "Technische Reparaties",
      description: "AI-ondersteunde diagnose en stap-voor-stap reparatiehandleidingen.",
      bgColor: "bg-pink-50",
      iconBg: "bg-pink-100"
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-green-500" />,
      title: "Directe Ondersteuning",
      description: "Krijg onmiddellijk antwoorden op complexe technische vragen.",
      bgColor: "bg-green-50",
      iconBg: "bg-green-100"
    },
    {
      icon: <Music className="w-6 h-6 text-orange-500" />,
      title: "Expertise Database",
      description: "Toegang tot uitgebreide kennis van technische procedures.",
      bgColor: "bg-orange-50",
      iconBg: "bg-orange-100"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
      {features.map((feature, index) => (
        <Card key={index} className={`p-6 border-0 ${feature.bgColor} hover:shadow-md transition-shadow cursor-pointer`}>
          <div className={`w-12 h-12 rounded-lg ${feature.iconBg} flex items-center justify-center mb-4`}>
            {feature.icon}
          </div>
          <h3 className="text-gray-900 mb-2">{feature.title}</h3>
          <p className="text-gray-600 text-sm">{feature.description}</p>
        </Card>
      ))}
    </div>
  );
}