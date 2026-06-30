import AnalyticsError from "./AnalyticsError";
import AnalyticsMain from "./analyticsPage";

interface UrlAnalyticsProps {
  params: Promise<{ id: string }>;
}


async function UrlAnalytics({params} : UrlAnalyticsProps) {
  const { id } = await params;

  if (!id) {
    return <AnalyticsError statusCode={404} error={'URL not found or id not provided'} />
  }

  return <div className="flex flex-col  bg-white dark:bg-zinc-950 text-center">
    <AnalyticsMain id={id}  />
  </div>
} 

export default UrlAnalytics;