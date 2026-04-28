"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaPlus, FaThumbsUp } from "react-icons/fa";
import { GiClothes, GiHanger } from "react-icons/gi";
import { useScreenSize } from "@/hooks";

export const MobileNavBar = () => {
  const { isMobile } = useScreenSize();
  const pathname = usePathname();

  if (!isMobile) {
    return null;
  }

  const navItems = [
    {
      href: "/wardrobe",
      icon: <GiHanger size={30} />,
      label: "WardRobe",
    },
    {
      href: "/clothes",
      icon: <GiClothes size={30} />,
      label: "All cloths",
    },
    {
      href: "/clothes/add",
      icon: <FaPlus size={20} className="text-white" />,
      label: "Add Cloth",
      isAddButton: true,
    },
    {
      href: "/liked",
      icon: <FaThumbsUp size={30} />,
      label: "Liked",
    },
    {
      href: "/profile",
      icon: <GiClothes size={30} />,
      label: "Profile",
    },
  ];

  return (
    <div className="border-t border-border grid grid-cols-5 bg-white dark:bg-black relative">
      {navItems.map((item) => {
        const isActive = pathname === item.href;

        if (item.isAddButton) {
          return (
            <Link
              key={item.href}
              href={item.href}
              className="w-full h-full relative"
            >
              <div className="absolute -top-7 p-1 flex flex-col gap-1 w-full items-center">
                <div className="rounded-full border-2 border-white bg-primary w-14 h-14 flex flex-col items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95">
                  {item.icon}
                </div>
                <h5 className="text-xs font-bold">{item.label}</h5>
              </div>
            </Link>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center p-2 transition-colors ${
              isActive
                ? "text-primary"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
            }`}
          >
            {item.icon}
            <h5 className="text-xs font-bold mt-1">{item.label}</h5>
          </Link>
        );
      })}
    </div>
  );
};
