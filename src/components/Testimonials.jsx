import img from "../assets/download (3).jpeg";
const Testimonials = () => {
  return (
    <section className="py-16 text-center">
      <h2 className="text-3xl mb-8">Testimonials</h2>

      <div className="grid md:grid-cols-3 gap-6 px-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-6 shadow rounded-xl">
            <img src={img} className="rounded-full mx-auto mb-4" />
            <p>"Amazing results!"</p>
            <h4 className="mt-2 font-bold">Client {i}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

// const Testimonials = () => {
//   return (
//     <section className="py-20 text-center">
//       <h2 className="text-3xl mb-10">Testimonials</h2>

//       <div className="grid md:grid-cols-3 gap-6 px-6">
//         {[1, 2, 3].map((i) => (
//           <motion.div
//             key={i}
//             whileHover={{ scale: 1.05 }}
//             className="p-6 bg-white shadow rounded-xl"
//           >
//             <p>"Amazing results!"</p>
//             <h4 className="mt-2 font-bold">Client {i}</h4>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Testimonials;
