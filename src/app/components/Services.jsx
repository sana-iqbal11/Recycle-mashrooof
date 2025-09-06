import { FaRecycle, FaIndustry, FaLeaf } from 'react-icons/fa';

const servicesData = [
  {
    id: 1,
    icon: <FaRecycle className="text-green-600 text-5xl mb-6" />,
    title: "Plastic Bottle Collection",
    description: "We collect plastic bottles from homes and businesses with eco-friendly methods.",
  },
  {
    id: 2,
    icon: <FaIndustry className="text-green-600 text-5xl mb-6" />,
    title: "Recycling Processing",
    description: "Advanced recycling technologies transform plastic waste into reusable materials.",
  },
  {
    id: 3,
    icon: <FaLeaf className="text-green-600 text-5xl mb-6" />,
    title: "Environmental Awareness",
    description: "We educate communities about the benefits of recycling and sustainable living.",
  },
];
export default function Services() {
    return (
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Our Services</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {servicesData.map(({ id, icon, title, description }) => (
              <div
                key={id}
                className="flex flex-col items-center p-8 border rounded-lg shadow hover:shadow-xl transition"
              >
                {icon}
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">{title}</h3>
                <p className="text-center text-gray-700">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  