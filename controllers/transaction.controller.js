import { prisma } from "../lib/prisma.js"

export const createTransaction = async (req, res) => {
    try {
        const { customerId, items } = req.body

        if (!customerId || !items || items.length === 0) {
            return res.status(400).json({
                message: "customerId dan items wajib diisi"
            })
        }

        const result = await prisma.$transaction(async (tx) => {

            const newTransaction = await tx.transaction.create({
                data: {
                    customerId: parseInt(customerId)
                }
            })

            for (const item of items) {
                const product = await tx.product.findUnique({
                    where: { id: parseInt(item.productId) }
                })

                if (!product) {
                    throw new Error(`Product ID ${item.productId} tidak ditemukan`)
                }

                await tx.transactionDetail.create({
                    data: {
                        transactionId: newTransaction.id,
                        productId: product.id,
                        qty: parseInt(item.qty)
                    }
                })
            }

            return newTransaction
        })

        res.json({
            message: "Transaction Successfully Created",
            data: result
        })

    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        })
    }
}