-- CreateTable
CREATE TABLE "avocados" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "deletedAt" DATETIME,
    "name" TEXT NOT NULL,
    "sku" TEXT NOT NULL,
    "price" REAL NOT NULL,
    "image" TEXT NOT NULL,
    "attributesId" TEXT NOT NULL,
    CONSTRAINT "avocados_attributesId_fkey" FOREIGN KEY ("attributesId") REFERENCES "attributes" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "attributes" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "description" TEXT,
    "shape" TEXT,
    "hardiness" TEXT,
    "taste" TEXT
);

-- CreateIndex
CREATE UNIQUE INDEX "avocados_sku_key" ON "avocados"("sku");

-- CreateIndex
CREATE UNIQUE INDEX "avocados_attributesId_key" ON "avocados"("attributesId");
