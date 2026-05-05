"use client";

import { useState } from "react";
import { Clothing } from "../../generated/prisma/client";
import Image from "next/image";
import { FaHeart } from "react-icons/fa";

export function ClothingCard({ clothing }: { clothing: Clothing }) {
  const [favorited, setFavorited] = useState(false);

  return (
    <div className="relative w-full rounded-lg overflow-hidden border border-border group">
      {/* Image container — drives the card height */}
      <div className="relative w-full h-52 overflow-hidden bg-neutral-50">
        <Image
          src={clothing.imageUrl}
          alt={clothing.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Favorite button */}
      <button
        className={`absolute top-2 right-2 p-1.5 rounded-full ${
          favorited ? "bg-red-500 text-white" : "bg-white text-gray-500"
        }`}
        onClick={() => setFavorited(!favorited)}
      >
        <FaHeart />
      </button>

      {/* Name */}
      <div className="p-2">
        <p className="capitalize text-sm font-medium text-foreground">
          {clothing.name}
        </p>
      </div>
    </div>
  );
}
