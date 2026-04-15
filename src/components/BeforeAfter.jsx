// const BeforeAfter = () => {
//   return (
//     <section className="py-16 text-center">
//       <h2 className="text-3xl font-semibold mb-10">Before & After</h2>

//       <div className="grid md:grid-cols-3 gap-6 px-6">
//         {[1, 2, 3].map((i) => (
//           <div key={i} className="bg-white shadow rounded-xl p-4">
//             <img
//               src="https://via.placeholder.com/300"
//               className="rounded mb-2"
//             />
//             <p className="text-sm">Before → After</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default BeforeAfter;
import img1 from "../assets/download (3).jpeg";
import { useState } from "react";

const BeforeAfter = () => {
  const [value, setValue] = useState(50);

  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl mb-10 font-semibold">Before & After</h2>

      <div className="relative w-[300px] mx-auto">
        <img src={img1} className="rounded-xl" />

        <div
          className="absolute top-0 left-0 overflow-hidden rounded-xl"
          style={{ width: `${value}%` }}
        >
          <img src={img1} />
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full mt-4"
        />
      </div>
    </section>
  );
};

export default BeforeAfter;
