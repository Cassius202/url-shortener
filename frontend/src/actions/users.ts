'use server';

import { User, UserFormData } from "@/constants/types";
import { ServerResponse } from "@/constants/types";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { cookies, headers as nextJsHeaders } from 'next/headers';
const API_URL = 'http://localhost:5000/auth';

const checkEmail = (email: string): boolean => {
  const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
}

const checkEmailAndPassword = (email: string, password: string): boolean => {
  return checkEmail(email) && password.length >= 8;
}


const apiCall = async (
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> => {
  const cookieStore = await cookies();
  const nextHeaders = await nextJsHeaders();
  
  // 1. Fallback to an empty string so it's never 'null'
  const userAgent = nextHeaders.get('user-agent') || ''; 
  const token = cookieStore.get('jwt')?.value;

  // 2. Safely merge all headers together using standard Record<string, string>
  const mergedHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...Object.fromEntries(new Headers(options.headers).entries()), // Safely flattens any header type
    'User-Agent': userAgent,
  };

  // 3. Conditionally add the cookie token if it exists
  if (token) {
    mergedHeaders['Cookie'] = `jwt=${token}`;
  }

  return fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: mergedHeaders,
  });
};

export async function getCurrentUser(): Promise<ServerResponse<User>> {
  try {
    const response = await apiCall('/me');
    const data = await response.json();

    if (!response.ok) {
      return {
        error: data.error || response.statusText,
        data: null,
        success: false,
      };
    }

    return {
      error: null,
      data: data.user || data,
      success: true,
    };
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return {
      error: errorMessage,
      data: null,
      success: false,
    };
  }
}

export async function createUser(
  email: string,
  password: string
): Promise<ServerResponse<User>> {
  try {
    if (!checkEmail(email)) {
      throw new Error('Invalid email format');
    }
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }

    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok || data.error) {
      throw new Error(data.error || response.statusText);
    }

    // ✅ Auto-login after registration
    const loginResult = await loginWithPassword({ email, password });
    if (!loginResult.success) {
      throw new Error(loginResult.error || 'Login failed after registration');
    }

    return {
      error: null,
      data: data as User,
      success: true,
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Unknown error';
    return {
      error: errorMessage,
      data: null,
      success: false,
    };
  }
}

export async function logOut() {
  const cookieStore = await cookies();

  try {
    // ✅ Call logout with current token
    await apiCall('/logout', { method: 'POST' });
  } catch (error) {
    console.error('Logout error:', error);
    // Continue even if server logout fails
  }

  cookieStore.delete('jwt');
  revalidatePath('/', 'layout');
  redirect('/auth/login');
}

export const loginWithPassword = async ({
  email,
  password,
}: UserFormData): Promise<ServerResponse<User>> => {
  try {
    if (!checkEmailAndPassword(email, password)) {
      throw new Error('Invalid email or password');
    }

    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok || data.error) {
      throw new Error(data.error || response.statusText);
    }

    // ✅ Extract token from Set-Cookie header
    const setCookie = response.headers.get('set-cookie');
    const cookieStore = await cookies();

    if (setCookie) {
      // Parse the JWT token from set-cookie header
      // Format: jwt=TOKEN_VALUE; HttpOnly; Path=/; Max-Age=18000; SameSite=Strict
      const tokenMatch = setCookie.match(/jwt=([^;]+)/);
      
      if (tokenMatch && tokenMatch[1]) {
        const token = tokenMatch[1];
        cookieStore.set('jwt', token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          maxAge: 60 * 60 * 5, // 5 hours
          sameSite: 'strict',
          path: '/',
        });
      } else {
        throw new Error('No token in Set-Cookie header');
      }
    } else {
      throw new Error('No Set-Cookie header received');
    }

    return {
      error: null,
      data: data as User,
      success: true,
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Error logging in';
    return {
      error: errorMessage,
      data: null,
      success: false,
    };
  }
};

// ✅ Helper to make authenticated API calls from client components
export async function getToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get('jwt')?.value || null;
}