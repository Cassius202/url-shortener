// 'use server'

// import { User, UserFormData } from "@/constants/types";
// import { ServerResponse } from "@/constants/types";
// import { redirect } from "next/navigation";
// import { cookies } from "next/headers";
// import { revalidatePath } from "next/cache";
// import { format } from "path";

// const API_URL = 'http://localhost:5000/auth'

// const checkEmail = (email: string) : boolean => {
//   const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
//   return re.test(String(email).toLowerCase());
// }

// const checkEmailAndPassword = (email: string, password: string) : boolean => {
//   if (!checkEmail(email)) {
//     return false;
//   }
//   if (password.length < 8) {
//     return false;
//   }
//   return true;
// }

// const formatCookie = (cookie: string): Record<string, string> => {
//   const cookieParts = cookie.split(';')
//   const cookieObj: Record<string, string> = {}

//   cookieParts.forEach(part => {
//     const eqIndex = part.indexOf('=') // find first = only
//     if (eqIndex === -1) {
//       cookieObj[part.trim()] = 'true' // flags like HttpOnly have no value
//       return
//     }
//     const key = part.slice(0, eqIndex).trim()
//     const value = part.slice(eqIndex + 1) // everything after first =
//     cookieObj[key] = value
//   })

//   return cookieObj
// }
// export async function getCurrentUser() : Promise<ServerResponse<User>> {
//   try {
//     const cookieStore = await cookies(); // Get cookies from the browser
//     const token = cookieStore.get('jwt')?.value;

//     if (!token) return {
//       error: 'No token found',
//       data: null,
//       success: false,
//     }

//     const response = await fetch(`${API_URL}/me`, {
//       headers: {
//         // 'Authorization': `Bearer ${token}`,
//         "Cookie": `jwt=${token}`,
//       }
//     });
//     const data = await response.json();

//     if (!response.ok) {
//       return {
//         error: data.error || response.statusText,
//         data: null,
//         success: false,
//       }
//     }

//     const user = data.user;

//     return {
//       error: null,
//       data: user,
//       success: true,
//     }

//   } catch (error: unknown) {
//     const errorMessage = error instanceof Error ? error.message : 'Unknown error';
//     return {
//       error: errorMessage,
//       data: null,
//       success: false,
//     }
//   }
// }

// export async function createUser(email: string, password: string) : Promise<ServerResponse<User>> {
//   try {
//     if (!checkEmail(email)) {
//       throw new Error('Invalid email format');
//     }
//     if (password.length < 8) {
//       throw new Error('Password must be at least 8 characters long');
//     }
//     const optionsObj = {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         email,
//         password,
//       }),
//     }
//     const response = await fetch(`${API_URL}/register`, optionsObj);

//     const data = await response.json();

//     if (!response.ok || data.error) {
//       throw new Error(data.error || response.statusText);
//     }

//     return {
//       error: null,
//       data: data as User,
//       success: true,
//     }

//   } catch(err: unknown) {
//     const errorMessage = err instanceof Error ? err.message : 'Unknown error';
//     return {
//       error: errorMessage,
//       data: null,
//       success: false,
//     }
//   }
// }

// export async function logOut() {
//   const cookieStore = await cookies(); // Get cookies from the browser
//   const token = cookieStore.get('jwt')?.value;

//   if (!token) {
//     redirect('/auth/login');
//   }
  
//   const res = await fetch(`${API_URL}/logout`, {
//     method: 'POST',
//     headers: {
//       'Cookie': `jwt=${token}`,
//     },
//   });

//   if (!res.ok) {
//     console.error(res);
//     if (res.status === 401) {
//       return;
//     }
//   }

//   cookieStore.delete('jwt');

//   revalidatePath('/', "layout");
//   redirect('/auth/login');
// }

// export const loginWithPassword = async ({email, password} : UserFormData) : Promise<ServerResponse<User>> => {
//   try {
//     if (!checkEmailAndPassword(email, password)) {
//       throw new Error('Invalid email or password');
//     }

//     const optionsObj = {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       // credentials: 'include',
//       body: JSON.stringify({
//         email,
//         password,
//       }),
//     }

//     const response = await fetch(`${API_URL}/login`, optionsObj);

//     const data = await response.json();

//     if (!response.ok || data.error) {
//       throw new Error(data.error || response.statusText);
//     };

//     const cookieStore = await cookies();
//     const setCookie = response.headers.get('set-cookie');

//     if (setCookie) {
//       const cookieObj = formatCookie(setCookie);
//       const token = cookieObj.jwt;
//       cookieStore.set('jwt', token, { 
//         httpOnly: true, 
//         maxAge: 60 * 60 * 5, //5 hrs
//         sameSite: 'strict'
//        });
//     }
//     return {
//       error: null,
//       data: data as User,
//       success: true,
//     }
//   } catch (err: unknown) {
//     const errorMessage = err instanceof Error ? err.message : 'Error Loggin in';
//     return {
//       error: errorMessage,
//       data: null,
//       success: false,
//     }
//   }
// }