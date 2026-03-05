-- CreateTable
CREATE TABLE "Productos" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "precio" INTEGER NOT NULL,

    CONSTRAINT "Productos_pkey" PRIMARY KEY ("id")
);
