/*
  Warnings:

  - You are about to drop the column `created_at` on the `products` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at` on the `products` table. All the data in the column will be lost.
  - You are about to drop the `transaction_details` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `transaction_details` DROP FOREIGN KEY `transaction_details_productId_fkey`;

-- DropForeignKey
ALTER TABLE `transaction_details` DROP FOREIGN KEY `transaction_details_transactionId_fkey`;

-- AlterTable
ALTER TABLE `products` DROP COLUMN `created_at`,
    DROP COLUMN `updated_at`;

-- DropTable
DROP TABLE `transaction_details`;
