export interface RawUrl {
    id: number;
    user_id: number;
    long_url: string;
    short_code: string;
    clicks: number;
    created_at: Date;
}

export const sanitizeUrl = (url: RawUrl) : ShortUrl => {
  return {
    id: String(url.id),
    userId: String(url.user_id),
    longUrl: url.long_url,
    clicks: url.clicks,
    shortCode: url.short_code,
    createdAt: url.created_at
  }
}

export const formatUrlForInput = (text: string): string => {

  if (text.startsWith("www.")) {
    console.log("www.");
    return `https://${text}`;
  }

  const cleanText = text.replace(/^\.+/, "").replace(/\s+/,"");
  return `https://${cleanText}`;

}

