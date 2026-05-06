import bcrypt from 'bcrypt'
import { prisma } from '../lib/prisma.js'

// REGISTER CUSTOMER
export const registerCustomer = async (req, res) => {
    const { username, password, no_Telp } = req.body

    // cek username
    const isUsernameExist = await prisma.customer.findUnique({
        where: {
            username: username
        }
    })

    if (isUsernameExist){
        return res.status(400).json({
            message: 'Username Already Exist'
        })
    }

    // hash password
    const hashPassword = bcrypt.hashSync(password, 12)
    
    // simpan ke database
    await prisma.customer.create({
        data: {
            username,
            password: hashPassword,
            no_Telp
        }
    })

    return res.json({
        message: 'Register Customer Successfully'
    })
}

// LOGIN CUSTOMER
export const loginCustomer = async (req, res) => {
    const { username, password } = req.body

    const isUsernameExist = await prisma.customer.findUnique({
        where: {
            username: username
        }
    })

    if (!isUsernameExist) {
        return res.status(404).json({
            message: 'Username Not Found'
        })
    }

    const hashPassword = isUsernameExist.password

    if(!bcrypt.compareSync(password, hashPassword)){
        return res.status(401).json({
            message:'Incorrect Password'
        })
    }

    return res.json ({
        message: 'Login Customer Successfully',
        data: {
            username: isUsernameExist.username,
            no_Telp: isUsernameExist.no_Telp,
            role: isUsernameExist.role
        }
    })
}