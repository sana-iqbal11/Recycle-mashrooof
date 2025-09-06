// components/Contact.jsx
export default function ContactUs() {
    return (
      <section id="contact" className="bg-[#F1EBD3] text-[#1F3D1E] py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-[#A2873B] mb-10">
            Contact Us
          </h2>
  
          <div className="grid md:grid-cols-2 gap-10">
            {/* Contact Info */}
            <div className="space-y-4 text-lg">
              <p>
                📍 <strong>Address:</strong> Villa 16, Al Ittar Street, Baniyas East, Abu Dhabi
              </p>
              <p>
                📞 <strong>Phone:</strong> +971 50 123 4567
              </p>
              <p>
                ✉️ <strong>Email:</strong> info@almaroofrecycle.com
              </p>
            </div>
  
            {/* Google Map */}
            <div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.861148779767!2d54.5412!3d24.2789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e49d4f7b6b9b5%3A0xa0f8f7!2sBaniyas%20East%2C%20Abu%20Dhabi!5e0!3m2!1sen!2sae!4v1700000000000"
                width="100%"
                height="300"
                allowFullScreen=""
                loading="lazy"
                className="rounded-xl shadow-md"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    );
  }
  