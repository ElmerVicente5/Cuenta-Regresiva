export default function Testimonios() {
  return (      
    <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8">Testimonios</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "Una experiencia transformadora.", author: "Carlos R." },
              { quote: "Conocí a líderes inspiradores.", author: "Sofía M." },
              { quote: "El networking fue increíble.", author: "Laura T." }
            ].map((testimonial, index) => (
              <div key={index} className="p-6 bg-gray-100 rounded-lg shadow-lg">
                <p className="italic">"{testimonial.quote}"</p>
                <p className="mt-4 font-semibold">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}