import { Metadata } from "next";
import { SideDesign } from "./_components/SideDesign";

export const metadata: Metadata = {
  title: "Url Shortener Login Page",
  description: "URL shortener with analytics",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-full flex flex-col">
      <div className="h-svh lg:grid lg:grid-cols-2 w-full bg-white dark:bg-zinc-950 flex justify-center items-center">
        <div>{children}</div>
        <SideDesign />
      </div>
    </div>
  );
}
