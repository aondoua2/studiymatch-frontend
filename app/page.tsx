"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HERO SECTION */}
      <section className="relative w-full h-[85vh] flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <span className="inline-block px-4 py-1 mb-6 bg-blue-600 text-white text-sm rounded-full">
            ⭐ 500+ Students Connected
          </span>

          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            Find Your Perfect Study <br /> Partner in Seconds
          </h1>

          <p className="text-xl text-gray-700 mb-8">
            Match by class, sync by schedule. Connect with classmates who share
            your courses and availability.
          </p>

          <div className="flex justify-center gap-4">
            <a
              href="#"
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg text-lg shadow-md hover:bg-blue-700"
            >
              Get Started Free →
            </a>

            <a
              href="#"
              className="px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg text-lg shadow-md hover:bg-gray-300"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            How StudyMatch Helps You
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="p-8 bg-white rounded-xl shadow text-center">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-xl font-semibold mb-2">Set Your Schedule</h3>
              <p className="text-gray-600">
                Add your classes and availability to get matched instantly.
              </p>
            </div>

            <div className="p-8 bg-white rounded-xl shadow text-center">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-semibold mb-2">Smart Matching</h3>
              <p className="text-gray-600">
                AI finds students with matching classes and schedules.
              </p>
            </div>

            <div className="p-8 bg-white rounded-xl shadow text-center">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-semibold mb-2">Connect & Study</h3>
              <p className="text-gray-600">
                Build study groups and connect with classmates easily.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500">
        © {new Date().getFullYear()} StudyMatch — All rights reserved.
      </footer>
    </main>
  );
}



// "use client";

// import { useState, useEffect } from "react";
// import { fetchStudents, addStudent, deleteStudent } from "@/lib/api";

// type Student = {
//   id: number;
//   name: string;
//   favorite_color: string;
// };

// export default function Home() {
//   const [students, setStudents] = useState<Student[]>([]);
//   const [name, setName] = useState("");
//   const [color, setColor] = useState("");

//   useEffect(() => {
//     loadStudents();
//   }, []);

//   async function loadStudents() {
//     try {
//       const data = await fetchStudents();
//       setStudents(data);
//     } catch (err) {
//       console.error("Error loading students:", err);
//     }
//   }

//   async function handleAdd() {
//     if (!name || !color) return;

//     try {
//       await addStudent({ name, favorite_color: color });
//       setName("");
//       setColor("");
//       loadStudents();
//     } catch (err) {
//       console.error("Error adding:", err);
//     }
//   }

//   async function handleDelete(id: number) {
//     try {
//       await deleteStudent(id);
//       loadStudents();
//     } catch (err) {
//       console.error("Error deleting:", err);
//     }
//   }

//   return (
//     <main className="p-10 max-w-3xl mx-auto">
//       <h1 className="text-4xl font-bold mb-6">Favorite Colors 🎨</h1>

//       <div className="flex gap-3 mb-6">
//         <input
//           className="border p-2 rounded w-full"
//           placeholder="Student name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <input
//           className="border p-2 rounded w-full"
//           placeholder="Favorite color"
//           value={color}
//           onChange={(e) => setColor(e.target.value)}
//         />
//         <button
//           onClick={handleAdd}
//           className="bg-blue-600 text-white px-4 rounded"
//         >
//           Add
//         </button>
//       </div>

//       <div className="bg-white p-4 rounded shadow">
//         <h2 className="text-xl font-semibold mb-4">
//           Students ({students.length})
//         </h2>

//         <ul className="space-y-3">
//           {students.map((s) => (
//             <li
//               key={s.id}
//               className="flex items-center justify-between p-3 rounded bg-gray-100"
//             >
//               <div className="flex items-center gap-3">
//                 <div
//                   className="w-6 h-6 rounded-full"
//                   style={{ backgroundColor: s.favorite_color }}
//                 ></div>
//                 <span className="font-semibold">{s.name}</span>
//                 <span className="text-gray-500">— {s.favorite_color}</span>
//               </div>

//               <button
//                 onClick={() => handleDelete(s.id)}
//                 className="text-red-500 hover:underline"
//               >
//                 Delete
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </main>
//   );
// }







// // "use client";
// // import { useState, useEffect } from "react";
// // import { fetchStudents, addStudent, deleteStudent } from "@/lib/api";

// // type Student = {
// //   id: number;
// //   name: string;
// //   favorite_color: string;
// // };

// // export default function Home() {
// //   const [students, setStudents] = useState<Student[]>([]);
// //   const [name, setName] = useState("");
// //   const [color, setColor] = useState("");

// //   useEffect(() => {
// //     loadStudents();
// //   }, []);

// //   async function loadStudents() {
// //     try {
// //       const data = await fetchStudents();
// //       setStudents(data);
// //     } catch (err) {
// //       console.error("Error loading students:", err);
// //     }
// //   }

// //   async function handleAdd() {
// //     if (!name || !color) return;

// //     try {
// //       await addStudent({ name, favorite_color: color });
// //       setName("");
// //       setColor("");
// //       loadStudents();
// //     } catch (err) {
// //       console.error("Error adding:", err);
// //     }
// //   }

// //   async function handleDelete(id: number) {
// //     try {
// //       await deleteStudent(id);
// //       loadStudents();
// //     } catch (err) {
// //       console.error("Error deleting:", err);
// //     }
// //   }

// //   return (
// //     <main className="p-10 max-w-3xl mx-auto">
// //       <h1 className="text-4xl font-bold mb-6">Favorite Colors 🎨</h1>

// //       <div className="flex gap-3 mb-6">
// //         <input
// //           className="border p-2 rounded w-full"
// //           placeholder="Student name"
// //           value={name}
// //           onChange={(e) => setName(e.target.value)}
// //         />
// //         <input
// //           className="border p-2 rounded w-full"
// //           placeholder="Favorite color"
// //           value={color}
// //           onChange={(e) => setColor(e.target.value)}
// //         />
// //         <button
// //           onClick={handleAdd}
// //           className="bg-blue-600 text-white px-4 rounded"
// //         >
// //           Add
// //         </button>
// //       </div>

// //       <div className="bg-white p-4 rounded shadow">
// //         <h2 className="text-xl font-semibold mb-4">
// //           Students ({students.length})
// //         </h2>

// //         <ul className="space-y-3">
// //           {students.map((s) => (
// //             <li
// //               key={s.id}
// //               className="flex items-center justify-between p-3 rounded bg-gray-100"
// //             >
// //               <div className="flex items-center gap-3">
// //                 <div
// //                   className="w-6 h-6 rounded-full"
// //                   style={{ backgroundColor: s.favorite_color }}
// //                 ></div>
// //                 <span className="font-semibold">{s.name}</span>
// //                 <span className="text-gray-500">— {s.favorite_color}</span>
// //               </div>

// //               <button
// //                 onClick={() => handleDelete(s.id)}
// //                 className="text-red-500 hover:underline"
// //               >
// //                 Delete
// //               </button>
// //             </li>
// //           ))}
// //         </ul>
// //       </div>
// //     </main>
// //   );
// // }
// // // import Image from "next/image";

// // // export default function Home() {
// // //   return (
// // //     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
// // //       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
// // //         <Image
// // //           className="dark:invert"
// // //           src="/next.svg"
// // //           alt="Next.js logo"
// // //           width={100}
// // //           height={20}
// // //           priority
// // //         />
// // //         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
// // //           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
// // //             To get started, edit the page.tsx file.
// // //           </h1>
// // //           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
// // //             Looking for a starting point or more instructions? Head over to{" "}
// // //             <a
// // //               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // //               className="font-medium text-zinc-950 dark:text-zinc-50"
// // //             >
// // //               Templates
// // //             </a>{" "}
// // //             or the{" "}
// // //             <a
// // //               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // //               className="font-medium text-zinc-950 dark:text-zinc-50"
// // //             >
// // //               Learning
// // //             </a>{" "}
// // //             center.
// // //           </p>
// // //         </div>
// // //         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
// // //           <a
// // //             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
// // //             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // //             target="_blank"
// // //             rel="noopener noreferrer"
// // //           >
// // //             <Image
// // //               className="dark:invert"
// // //               src="/vercel.svg"
// // //               alt="Vercel logomark"
// // //               width={16}
// // //               height={16}
// // //             />
// // //             Deploy Now
// // //           </a>
// // //           <a
// // //             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
// // //             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // //             target="_blank"
// // //             rel="noopener noreferrer"
// // //           >
// // //             Documentation
// // //           </a>
// // //         </div>
// // //       </main>
// // //     </div>
// // //   );
// // // }
