import express from "express"
import {
    create,
    getALL,
    getById,
    update,
    deleteTransaction
} from "../controllers/transaction.controller.js"

const router = express.Router()

router.post("/create", create)
router.get("/getALL", getALL)
router.get("/getbyid/:id", getById)
router.put("/update/:id", update)
router.delete("/delete/:id", deleteTransaction)

export default router