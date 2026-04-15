// const Benefits = () => {
//   const items = [
//     "Glowing Skin",
//     "Acne Reduction",
//     "Pore Tightening",
//     "Hydration",
//   ];

//   return (
//     <section className="bg-pink-50 py-16 text-center">
//       <h2 className="text-3xl mb-8">Benefits</h2>

//       <div className="grid md:grid-cols-4 gap-6 px-6">
//         {items.map((item, i) => (
//           <div
//             key={i}
//             className="bg-white p-6 rounded-xl shadow hover:scale-105 transition"
//           >
//             {item}
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Benefits;

import { FaSpa, FaSmile, FaTint } from "react-icons/fa";

const Benefits = () => {
  const data = [
    { icon: <FaSpa />, text: "Glowing Skin" },
    { icon: <FaSmile />, text: "Acne Removal" },
    { icon: <FaTint />, text: "Hydration Boost" },
  ];

  return (
    <section className="bg-pink-50 py-20 text-center">
      <h2 className="text-3xl mb-10">Benefits</h2>

      <div className="grid md:grid-cols-3 gap-6 px-6">
        {data.map((item, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-white shadow-lg hover:-translate-y-2 transition"
          >
            <div className="text-3xl text-pink-500 mb-3">{item.icon}</div>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;
