import { IMAGES } from "@/constants/assets";
import Image from "next/image";

export const SideDesign = () => {
  return (
    /* Added relative and overflow-hidden to let the fill image anchor properly */
    <div className="p-2 h-screen max-lg:hidden">
      <div className="hidden lg:block relative h-full w-full overflow-hidden rounded-2xl p-2">
      <Image 
        src={IMAGES.authDesignImage} 
        alt="bg-image" 
        fill // 👈 Tells Next.js to absolute fill the parent div
        priority
        className="object-cover rounded-2xl" 
      />
    </div>
    </div>
  );
};