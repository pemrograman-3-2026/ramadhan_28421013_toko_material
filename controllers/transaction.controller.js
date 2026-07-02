import { prisma } from "../lib/prisma.js"

export const create = async (req, res) => {
    const body = req.body

    await prisma.transaction.create({
        data: {
            customerId: Number(body.customerId),
            total: Number(body.total)
        }
    })

    return res.json({
        message: "Transaction added successfully"
    })
}

export const getById = async (req, res) => {
    const id = Number(req.params.id)

    const transaction = await prisma.transaction.findUnique({
        where: {
            id
        },
        include: {
            customer: true,
            details: true
        }
    })

    return res.json(transaction)
}

export const getALL = async (req, res) => {
    const transaction = await prisma.transaction.findMany({
        include: {
            customer: true
        }
    })

    return res.json(transaction)
}


export const update = async (req, res) => {
    const id = Number(req.params.id)

    await prisma.transaction.update({
        where: {
            id
        },
        data: {
            customerId: Number(req.body.customerId),
            total: Number(req.body.total)
        }
    })

    return res.json({
        message: "Data has been updated"
    })
}

export const deleteTransaction = async (req, res) => {
    const id = Number(req.params.id)

    await prisma.transaction.delete({
        where: {
            id: id
        }
    })

    return res.json({
        message:'Data has been deleted'
    })
}