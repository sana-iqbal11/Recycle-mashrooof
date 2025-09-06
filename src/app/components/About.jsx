export default function About() {
  return (
    <section id="about" className="bg-[#F1EBD3] py-16">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-10 px-6 md:px-12">
        
        {/* Left Image */}
        <div className="md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70"
            alt="About Recycling"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1F3D1E]">
            About <span className="text-[#A2873B]">Al Maroof Recycle</span>
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Al Maroof Recycle is dedicated to reducing plastic waste by recycling
            plastic bottles into reusable materials. Our mission is to create a
            sustainable future for Abu Dhabi and beyond.
          </p>
          <ul className="text-gray-800 space-y-2">
            <li>♻️ Eco-friendly recycling process</li>
            <li>🏭 Modern facilities in Abu Dhabi</li>
            <li>🌍 Committed to sustainability</li>
          </ul>
          <a
            href="#services"
            className="inline-block bg-[#1F3D1E] text-white px-6 py-3 rounded-lg hover:bg-[#A2873B] transition"
          >
            Our Services
          </a>
        </div>
      </div>
    </section>
  );
}
