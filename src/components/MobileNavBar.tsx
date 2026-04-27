"use client";
import { useScreenSize } from "@/hooks";
import { FaPlus, FaThumbsUp } from "react-icons/fa";
import { GiClothes, GiHanger } from "react-icons/gi";

export const MobileNavBar = () => {
  const { isMobile } = useScreenSize();

  if (!isMobile) {
    return;
  }

  return (
    <div className="border-t border-border grid grid-cols-5 absolute bottom-0">
      <div className="flex flex-col items-center justify-center p-2">
        <GiHanger size={30} />
        <h5 className="text-xs font-bold">WardRobe</h5>
      </div>

      <div className="flex flex-col items-center justify-center p-2">
        <GiClothes size={30} />
        <h5 className="text-xs font-bold">All cloths</h5>
      </div>

      <div className="w-full h-full relative">
        <div className="rounded-full bg-white absolute -top-7 p-1 flex flex-col gap-1">
          <div className="rounded-full bg-primary w-full h-14 flex flex-col items-center justify-center">
            <FaPlus size={20} className="text-white" />
          </div>
          <h5 className="text-xs font-bold">Add Cloth</h5>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-2">
        <FaThumbsUp size={30} />
        <h5 className="text-xs font-bold">All cloths</h5>
      </div>

      <div className="flex flex-col items-center justify-center p-2">
        <GiClothes size={30} />
        <h5 className="text-xs font-bold">All cloths</h5>
      </div>
    </div>
  );
};
