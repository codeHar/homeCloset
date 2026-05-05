export const dynamic = 'force-dynamic';

import { serverApi } from "@/lib";
import { Clothing } from "../../../../generated/prisma/browser";
import { ClothingCard } from "@/components";

const page = async () => {
  const res = await serverApi.get<Clothing[]>("/clothes");
  const clothes = res.data;
  console.log("res: ", clothes);

  // console.log("Clothes: ", clothes);
  return (
    <div className="p-4 container mx-auto">
      <h1 className="text-xl font-bold text-neutral-900 mb-4">Clothes</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {clothes.map((clothing) => (
          <ClothingCard key={clothing.id} clothing={clothing} />
        ))}
      </div>
    </div>

  );
};

export default page;
