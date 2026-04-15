const Procedure = () => {
  const steps = ["Consultation", "Skin Analysis", "Treatment", "Aftercare"];

  return (
    <section className="py-16 text-center">
      <h2 className="text-3xl mb-8">Procedure</h2>

      <div className="flex flex-col md:flex-row justify-center gap-6">
        {steps.map((step, i) => (
          <div key={i} className="p-4 border rounded-xl">
            <p className="font-bold">Step {i + 1}</p>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Procedure;
