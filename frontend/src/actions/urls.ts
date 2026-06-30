"use server";

import { ServerResponse, ShortUrl } from "@/constants/types";
import { RawUrl, sanitizeUrl } from "@/utils/utilities";
import { revalidatePath } from "next/cache";
import { cookies, headers as nextJsHeaders } from 'next/headers';

const API_URL = 'http://localhost:5000/urls';

export const createShortUrl = async ({ url, shortCode }: { url: string, shortCode: string }): Promise<ServerResponse<ShortUrl>> => {
  const cookieStore = await cookies(); // Get cookies from the browser
  const nextHeaders = await nextJsHeaders();
  const userAgent = nextHeaders.get('user-agent') || '';
  const token = cookieStore.get('jwt')?.value;

  if (!token) {
    return {
      error: 'Unauthorized to create short URL',
      data: null,
      success: false,
    }
  }

  const bodyObject : {longUrl: string, customCode?: string} = {
    longUrl: url,
  }

  if (shortCode && shortCode.trim().length > 0) {
    bodyObject.customCode = shortCode;
  }

  try {
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `jwt=${token}`,
        'User-Agent': userAgent,
      },
      body: JSON.stringify(bodyObject),
    }
    const response = await fetch(API_URL, requestOptions);
    const data = await response.json();

    if (!response.ok) {
      return {
        error: data.error || response.statusText,
        data: null,
        success: false,
      }
    }

    const newUrl = sanitizeUrl(data);

    revalidatePath("/dashboard/urls");

    return {
      data: newUrl,
      error: null,
      success: true,
    }
  } catch (e) {
    if (e instanceof Error) {
      return {
        error: e.message,
        data: null,
        success: false,
      }
    }
    return {
      error: 'Unknown error',
      data: null,
      success: false,
    }
  }
}

export const fetchMyUrls = async () : Promise<ServerResponse<{ urls: ShortUrl[] | null, status: number }>> => {
  try {
    const cookieStore = await cookies(); // Get cookies from the browser
    const nextHeaders = await nextJsHeaders();
    const userAgent = nextHeaders.get('user-agent') || '';
    const token = cookieStore.get('jwt')?.value;

    if (!token) {
      return {
        error: 'Unauthorized to get URLs',
        data: {
          urls: null,
          status: 401,
        },
        success: false,
      }
    }

    const response = await fetch(API_URL, {
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `jwt=${token}`,
        'User-Agent': userAgent,
      },
      method: 'GET',
    });

    const data = await response.json();

    if (!response.ok || !data) {
      console.error(data.error || response.statusText);
      return {
        error: data.error || response.statusText,
        data: {
          urls: null,
          status: response.status,
        },
        success: false,
      }
    }

    // Convert raw data to ShortUrl[] format

    const urls : ShortUrl[] = data.map((rawUrl: RawUrl) => {
      return sanitizeUrl(rawUrl);
    });

    return {
      error: null,
      data: {
        urls,
        status: 200,
      },
      success: true,
    }

  } catch (e : unknown) {
    const errorMessage = e instanceof Error ? e.message : 'Unknown error';

    return {
      error: errorMessage,
      data: {
        urls: null,
        status: 500,
      },
      success: false,
    }
  }
}

export const deleteUrl = async (id: string) : Promise<ServerResponse<null>> => {
  try {
    const cookieStore = await cookies(); // Get cookies from the browser
    const token = cookieStore.get('jwt')?.value;
    const nextHeaders = await nextJsHeaders();
    const userAgent = nextHeaders.get('user-agent') || '';
    if (!token) {
      return {
        error: 'Unauthorized to delete URL',
        data: null,
        success: false,
      }
    }

    const optionsObj = {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `jwt=${token}`,
        'User-Agent': userAgent,
      },
    }
    const response = await fetch(`${API_URL}/urls/${id}`, optionsObj);

    const data = await response.json();

    if (!response.ok) {
      console.error(data.error || response.statusText);
      return {
        error: data.error || response.statusText,
        data: null,
        success: false,
      }
    }

    return {
      error: null,
      data: null,
      success: true,
    }

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return {
      error: errorMessage,
      data: null,
      success: false,
    }
  }
}