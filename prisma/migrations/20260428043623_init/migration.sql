-- CreateEnum
CREATE TYPE "Category" AS ENUM ('TOP', 'BOTTOM', 'DRESS', 'SHOES', 'OUTERWEAR', 'ACCESSORY', 'BAG', 'HAT', 'SCARF', 'JEWELRY', 'OTHER');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clothes" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" "Category" NOT NULL,
    "tags" TEXT[],
    "imageUrl" TEXT NOT NULL,
    "isFavorite" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "user_id" TEXT NOT NULL,

    CONSTRAINT "clothes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "combinations" (
    "id" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "top_id" TEXT,
    "bottom_id" TEXT,
    "dress_id" TEXT,
    "shoes_id" TEXT,
    "outerwear_id" TEXT,
    "accessory_id" TEXT,
    "user_id" TEXT NOT NULL,

    CONSTRAINT "combinations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "favorites" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "combination_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,

    CONSTRAINT "favorites_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "clothes_user_id_idx" ON "clothes"("user_id");

-- CreateIndex
CREATE INDEX "clothes_category_idx" ON "clothes"("category");

-- CreateIndex
CREATE INDEX "combinations_user_id_idx" ON "combinations"("user_id");

-- CreateIndex
CREATE INDEX "combinations_rating_idx" ON "combinations"("rating");

-- CreateIndex
CREATE UNIQUE INDEX "combinations_top_id_bottom_id_dress_id_shoes_id_outerwear_i_key" ON "combinations"("top_id", "bottom_id", "dress_id", "shoes_id", "outerwear_id", "accessory_id", "user_id");

-- CreateIndex
CREATE UNIQUE INDEX "favorites_combination_id_user_id_key" ON "favorites"("combination_id", "user_id");

-- AddForeignKey
ALTER TABLE "clothes" ADD CONSTRAINT "clothes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "combinations" ADD CONSTRAINT "combinations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "favorites" ADD CONSTRAINT "favorites_combination_id_fkey" FOREIGN KEY ("combination_id") REFERENCES "combinations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "favorites" ADD CONSTRAINT "favorites_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
