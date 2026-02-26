// "use client";
// import { useState, ChangeEvent, FormEvent } from "react";

// type FormData = {
//   name: string;
//   email: string;
//   password: string;
// };

// interface FormErrors {
//   email?: string;
//   password?: string;
// }

// export default function ControlledForm() {
//   const [formData, setFormData] = useState<FormData>({
//     name: "",
//     email: "",
//     password: "",
//   });

  
//   const [errors, setErrors] = useState<FormErrors>({});

 
//   const validate = (): FormErrors => {
//     const newErrors: FormErrors = {};
//     //  if (!formData.email) {
//     //   newErrors.email = "Email is required";
//     // } else if (!formData.email.includes("@")) {
//     //   newErrors.email = "Email must contain @";
//     // }

//     if (!formData.email) {
//       newErrors.email = "Email is required";
//     }

//     if (formData.password.length < 6) {
//       newErrors.password = "Password is required";
//     }

//     return newErrors;
//   };

//   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const validationErrors = validate();
//     setErrors(validationErrors);

 
//     if (Object.keys(validationErrors).length > 0) return;

//     alert("Form Submitted");
//     console.log(formData);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded shadow-md w-96"
//       >
//         <input
//           name="name"
//           type="text"
//           value={formData.name}
//           onChange={handleChange}
//           placeholder="Name"
//           className="w-full p-2 border rounded mb-3"
//         />

//         <input
//           name="email"
//           type="email"
//           value={formData.email}
//           onChange={handleChange}
//           placeholder="Email"
//           className="w-full p-2 border rounded mb-1"
//         />
//         {errors.email && (
//           <p className="text-red-500 text-sm mb-2">{errors.email}</p>
//         )}

//         <input
//           name="password"
//           type="password"
//           value={formData.password}
//           onChange={handleChange}
//           placeholder="Password"
//           className="w-full p-2 border rounded mb-1"
//         />
//         {errors.password && (
//           <p className="text-red-500 text-sm mb-3">{errors.password}</p>
//         )}

//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white p-2 rounded"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }

// "use client";

// import { useForm } from "react-hook-form";

// interface LoginFormInputs {
//   email: string;
//   password: string;
// }

// export default function Home() {
//   const {
//     register,
//     handleSubmit, 
//     formState: { errors, isSubmitting },
//   } = useForm<LoginFormInputs>();

//   const onSubmit = (data: LoginFormInputs) => {
//     alert("Form Submitted");
//     console.log(data);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className="bg-white p-6 rounded shadow-md w-96"
//       >
//         {/* EMAIL */}
//         <input
//           type="email"
//           placeholder="enter Email"
//           {...register("email", {
//             required: "Email is required",
//           })}
//           className={`w-full p-2 border rounded mb-1 ${
//             errors.email ? "border-red-500" : "border-gray-300"
//           }`}
//         />
//         {errors.email && (
//           <p className="text-red-500 text-sm mb-3">
//             {errors.email.message}
//           </p>
//         )}

//         {/* PASSWORD */}
//         <input
//           type="password"
//           placeholder="Password"
//           {...register("password", {
//             required: "Password is required",
//             minLength: {
//               value: 6,
//               message: "Password must be at least 6 characters",
//             },
//           })}
//           className={`w-full p-2 border rounded mb-1 ${
//             errors.password ? "border-red-500" : "border-gray-300"
//           }`}
//         />
//         {errors.password && (
//           <p className="text-red-500 text-sm mb-4">
//             {errors.password.message}
//           </p>
//         )}

//         <button
//           type="submit"
//           disabled={isSubmitting}
//           className="w-full bg-blue-500 text-white p-2 rounded"
//         >
//           {isSubmitting ? "Submitting..." : "Submit"}
//         </button>
//       </form>
//     </div>
//   );
// }

// "use client";
// import { useState, ChangeEvent, FormEvent } from "react";

// interface FormData {
//   name: string;
//   email: string;
//   password: string;
// }

// interface FormErrors {
//   name?: string;
//   email?: string;
//   password?: string;
// }

// export default function LoginPage() {
//   const [formData, setFormData] = useState<FormData>({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const [errors, setErrors] = useState<FormErrors>({});
//   const [loading, setLoading] = useState<boolean>(false);
//   const [apiError, setApiError] = useState<string | null>(null);
//   const [success, setSuccess] = useState<boolean>(false);

//   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const validate = (): FormErrors => {
//     const newErrors: FormErrors = {};

//     if (!formData.name) {
//       newErrors.name = "Name is required";
//     }

//     if (!formData.email) {
//       newErrors.email = "Email is required";
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = "Email is invalid";
//     }

//     if (!formData.password) {
//       newErrors.password = "Password is required";
//     } else if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }

//     return newErrors;
//   };

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setSuccess(false);

//     const validationErrors = validate();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     try {
//       setLoading(true);
//       setApiError(null);

//       const response = await fetch(
//         "https://jsonplaceholder.typicode.com/posts",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(formData),
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to login");
//       }

//       const data = await response.json();
//       console.log("Success:", data);

//       setSuccess(true);
//       setFormData({ name: "", email: "", password: "" });
//       setErrors({});
//     } catch (error) {
//       if (error instanceof Error) {
//         setApiError(error.message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded shadow-md w-96"
//       >
//         <h2 className="text-xl font-bold mb-4 text-center">Login Form</h2>

//         <input
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           className={`w-full p-2 border rounded mb-2 ${
//             errors.name ? "border-red-500" : "border-gray-300"
//           }`}
//           placeholder="Enter name"
//         />
//         {errors.name && (
//           <p className="text-red-500 text-sm mb-2">{errors.name}</p>
//         )}

//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           className={`w-full p-2 border rounded mb-2 ${
//             errors.email ? "border-red-500" : "border-gray-300"
//           }`}
//           placeholder="Enter email"
//         />
//         {errors.email && (
//           <p className="text-red-500 text-sm mb-2">{errors.email}</p>
//         )}

//         <input
//           type="password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           className={`w-full p-2 border rounded mb-2 ${
//             errors.password ? "border-red-500" : "border-gray-300"
//           }`}
//           placeholder="Enter password"
//         />
//         {errors.password && (
//           <p className="text-red-500 text-sm mb-2">{errors.password}</p>
//         )}

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-blue-500 text-white p-2 rounded mt-2"
//         >
//           {loading ? "Submitting..." : "Submit"}
//         </button>

//         {apiError && (
//           <p className="text-red-600 text-sm mt-2 text-center">
//             {apiError}
//           </p>
//         )}

//         {success && (
//           <p className="text-green-600 text-sm mt-2 text-center">
//             Login Successful!
//           </p>
//         )}
//       </form>
//     </div>
//   );
// }
"use client";
import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  username: string;   // Added
  phone: string;      // Added
}

export default function UserPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data: User[] = await response.json();
        setUsers(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600 font-semibold">{error}</p>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>No user Found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Users List
      </h2>

      <div className="grid gap-4 max-w-3xl mx-auto">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white p-4 rounded shadow"
          >
            <h3 className="font-semibold text-lg">{user.name}</h3>
            <p className="text-sm text-gray-600">
               {user.email}
            </p>
            <p className="text-sm text-gray-600">
              {user.username}
            </p>
            <p className="text-sm text-gray-600">
             {user.phone}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
 
