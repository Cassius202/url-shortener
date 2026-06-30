import { Request, Response } from 'express';
import crypto from 'crypto';
import { createUrl, findUrlByShortCode, findUrlsByUserId, findUrlByLongUrl, incrementClicks, deleteUrl } from '../models/Url';
import { UAParser } from 'ua-parser-js';
import { recordClick } from '../models/Clicks';

/**we need 1. a post function to generate short code, 2. a get function to get the long url, 3. a delete function to delete the url, an increment clicks function */

const generateShortCode = () => {
  return crypto.randomBytes(3).toString('hex');
}

const getGeoData = async (req: Request) => {
  const userAgent = req.get('user-agent');
  const parser = new UAParser(userAgent);

  const result = parser.getResult();

  const ip_address = req.ip || req.socket.remoteAddress || null;
  const referrer = 'None';

  const device = result.device.type || 'desktop';
  const browser = result.browser.name || 'Unknown';
  const os = result.os.name || 'Unknown';

  let country: string | null = null;
  let city: string | null = null;

  try {
    const geoResponse = await fetch(`https://freeipapi.com/api/json/${ip_address}`);

    const geoData = await geoResponse.json();

    if (geoData.ipVersion && geoData.countryName) {
      country = geoData.countryName;
      city = geoData.city || 'Unspecified';
    }
  } catch (error) {
    console.log('⚠️ Geolocation failed, continuing without location data:', error);
  }

  return {
    ip_address,
    device,
    browser,
    os,
    country,
    city,
    referrer
  }
}

export const createShortUrl = async (req: Request, res: Response) => {
  try {
    const { longUrl, customCode } = req.body;
    const userId = req.user!.id;

    const existingUrl = await findUrlByLongUrl(longUrl, userId);
    if (existingUrl) {
      res.status(400).json({ error: 'You already have a short URL for this URL', url: existingUrl.short_code });
      return;
    }
    let shortCode = customCode || generateShortCode();

    if (customCode) {
      const taken = await findUrlByShortCode(shortCode);
      if (taken) {
        res.status(400).json({ error: 'This short code is already taken' });
        return;
      }
    }

    const url = await createUrl(longUrl, shortCode, userId);

    // res.status(201).json({url: url.short_code});
    res.status(201).json(url);
  } catch (e: unknown) {
    const errMessage = e instanceof Error ? e.message : 'Something went wrong';
    res.status(500).json({ error: errMessage });
    return;
  }
}

export const getMyUrls = async (req: Request, res: Response) => {
  try {
    const urls = await findUrlsByUserId(req.user!.id)
    res.json(urls)
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' })
  }
}

export const redirectUrl = async (req: Request, res: Response) => {
  try {
    const { code } = req.params;

    if (Array.isArray(code)) {
      res.status(400).json({ error: 'Invalid URL' });
      return;
    }

    const url = await findUrlByShortCode(code);

    if (!url) {
      res.status(404).json({ error: 'URL not found' });
      return;
    }

    const geoData = await getGeoData(req);
    
    recordClick(url.id, geoData).catch(e => console.error(e));

    //extract the click data from the request

    await incrementClicks(code).catch(e => console.error(e));

    // how do I know the result?

    res.redirect(url.long_url);
  } catch (e) {
    res.status(500).json({ error: 'Something went wrong' });
  }
}

export const deleteShortUrl = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const userId = req.user!.id;

    const deleted = await deleteUrl(id, userId);

    if (!deleted) {
      res.status(404).json({ error: 'URL not found' });
      return;
    }

    res.json({ message: 'URL deleted successfully' });
  } catch (e) {
    res.status(500).json({ error: 'Something went wrong' });
  }
}
/**q1. why didn't you also check if the short code exists in the database for that user? */