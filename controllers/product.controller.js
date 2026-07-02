import { prisma } from "../lib/prisma.js"

export const create = async (req,res) => {
    const body = req.body

    await prisma.product.create({
        data : {
            name : body.name,
            category : body.category,
            price : Number (body.price),
            stock : Number (body.stock)
        }
    })

    return res.json ({
        message : "product added successfully"
    })

}

export const getALL =  async (req,res) => {
    const product = await prisma.product.findMany({})

     return res.json(product)
}

export const getById = async (req, res) => {
    try {
        const id = Number(req.params.id)
        const product = await prisma.product.findUnique({
            where: { id }
        })
        return res.json(product)
    } catch (error) {
        return res.status(500).json({ message: "Error", error: error.message })
    }
}

export const update = async (req, res) => {
    try {
        const id = Number(req.params.id)
        const { name, category, price, stock } = req.body

        const updatedProduct = await prisma.product.update({
            where: { id },
            data: {
                name,
                category,
                price: parseInt(price),
                stock: parseInt(stock)
            }
        })
        return res.json({ message: "Product updated successfully", data: updatedProduct })
    } catch (error) {
        return res.status(500).json({ message: "Error", error: error.message })
    }
}

export const deleteProduct = async (req, res) => {
    const id = Number(req.params.id)

    await prisma.product.delete({
        where: {
            id: id
        }
    })

    return res.json({
        message:'Data has been deleted'
    })
}