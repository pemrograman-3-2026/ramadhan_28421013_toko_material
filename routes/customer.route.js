import express from "express"
import {
    registerCustomer,
    loginCustomer,
    getALL
} from "../controllers/customer.controller.js"

const router = express.Router()

router.post('/register', registerCustomer)
router.post('/login', loginCustomer)
router.get('/getALL', getALL)

export default router