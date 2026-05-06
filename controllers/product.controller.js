import { prisma } from "../lib/prisma.js"

export const createProduct = async (req, res) => {
    try {
        const { name, price, stock } = req.body

        const newProduct = await prisma.product.create({
            data: {
                name,
              price
            }
        })

        res.json({
            success: true,
            message: "Product Successfully Created",
            data: newProduct
        })

    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        })
    }
}