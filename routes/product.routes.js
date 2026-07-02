import express from "express"
import {
    create,
    getALL,
    getById,
    update,
    deleteProduct
} from "../controllers/product.controller.js"

const router = express.Router()

router.post("/create", create)
router.get("/getALL", getALL)
router.get("/getbyid/:id", getById)
router.put("/update/:id", update)
router.delete("/delete/:id", deleteProduct)

export default router