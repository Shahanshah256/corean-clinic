// const Pricing = () => {
//   return (
//     <section className="bg-pink-50 py-16 text-center">
//       <h2 className="text-3xl mb-8">Pricing</h2>

//       <div className="grid md:grid-cols-3 gap-6 px-6">
//         {[1999, 2999, 4999].map((price, i) => (
//           <div key={i} className="bg-white p-6 rounded-xl shadow">
//             <h3 className="text-xl font-bold">Plan {i + 1}</h3>
//             <p className="my-4">Starting from ₹{price}</p>
//             <button className="bg-pink-500 text-white px-4 py-2 rounded-full">
//               Choose
//             </button>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Pricing;
const Pricing = () => {
  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl mb-10">Pricing</h2>

      <div className="grid md:grid-cols-3 gap-6 px-6">
        <div className="p-6 rounded-2xl shadow">
          <h3>Basic</h3>
          <p className="my-4">₹1999</p>
        </div>

        <div className="p-6 rounded-2xl shadow-xl border-2 border-pink-500 scale-105">
          <h3 className="text-pink-500 font-bold">Most Popular</h3>
          <p className="my-4">₹2999</p>
        </div>

        <div className="p-6 rounded-2xl shadow">
          <h3>Premium</h3>
          <p className="my-4">₹4999</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
