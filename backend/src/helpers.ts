export interface Click {
  id: number;
  urlId: number;
  clickedAt: Date;
  ipAddress: string;
  country: string;
  city: string;
  device: string;
  browser: string;
  os: string;
  referrer: string;
}

export function mapClickToRow(click: Partial<Click>): Record<string, any> {
  return {
    id: click.id,
    url_id: click.urlId,
    clicked_at: click.clickedAt?.toISOString(),
    ip_address: click.ipAddress,
    country: click.country,
    city: click.city,
    device: click.device,
    browser: click.browser,
    os: click.os,
    referrer: click.referrer,
  };
}
