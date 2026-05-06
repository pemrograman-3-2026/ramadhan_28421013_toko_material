import express from "express"
import {
    registerCustomer,
    loginCustomer
} from "../controllers/customer.controller.js"

const router = express.Router()

// REGISTER CUSTOMER
router.post('/register', registerCustomer)

// LOGIN CUSTOMER
router.post('/login', loginCustomer)

export default router