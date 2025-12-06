// lib/api.ts

// Use Netlify environment variable OR fallback to localhost during development
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";

// GET all students
export async function fetchStudents() {
  const res = await fetch(`${API_BASE_URL}/api/students`);

  if (!res.ok) {
    throw new Error("Failed to fetch students");
  }

  return res.json();
}

// ADD a student
export async function addStudent(student: { name: string; favorite_color: string }) {
  const res = await fetch(`${API_BASE_URL}/api/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });

  if (!res.ok) {
    throw new Error("Failed to add student");
  }

  return res.json();
}

// DELETE a student
export async function deleteStudent(id: number) {
  const res = await fetch(`${API_BASE_URL}/api/students/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete student");
  }

  return res.json();
}





















// // lib/api.ts

// export const API_BASE_URL = "https://studymatch-backend-42kf.onrender.com";

// // GET all students
// export async function fetchStudents() {
//   const res = await fetch(`${API_BASE_URL}/api/students`);

//   if (!res.ok) {
//     throw new Error("Failed to fetch students");
//   }

//   return res.json();
// }

// // ADD a student
// export async function addStudent(student: { name: string; favorite_color: string }) {
//   const res = await fetch(`${API_BASE_URL}/api/students`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(student),
//   });

//   if (!res.ok) {
//     throw new Error("Failed to add student");
//   }

//   return res.json();
// }

// // DELETE a student
// export async function deleteStudent(id: number) {
//   const res = await fetch(`${API_BASE_URL}/api/students/${id}`, {
//     method: "DELETE",
//   });

//   if (!res.ok) {
//     throw new Error("Failed to delete student");
//   }

//   return res.json();
// }
