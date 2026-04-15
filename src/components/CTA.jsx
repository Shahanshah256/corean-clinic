const CTA = () => {
  return (
    <section className="bg-pink-500 text-white text-center py-16">
      <h2 className="text-3xl mb-4">Book Your Appointment Today</h2>

      <div className="flex justify-center gap-4">
        <button className="bg-white text-pink-500 px-6 py-2 rounded-full">
          Book Now
        </button>
        <a
          href="https://wa.me/919999999999"
          className="border px-6 py-2 rounded-full"
        >
          WhatsApp
        </a>
        <a href="tel:+919999999999" className="border px-6 py-2 rounded-full">
          Call
        </a>
      </div>
    </section>
  );
};

export default CTA;
