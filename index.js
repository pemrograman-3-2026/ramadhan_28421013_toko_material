import express from 'express'
import adminRoute from './routes/admin.route.js'
import customerRoutes from './routes/customer.route.js'
import productRoutes from './routes/product.routes.js' //
import transactionRoutes from './routes/transaction.route.js'


const app = express()
app.use(express.json())

app.get('/', (req, res) => {
    res.send("Helloworld!")
})

app.use('/admin', adminRoute)
app.use('/customer', customerRoutes)
app.use('/product', productRoutes) 
app.use('/transaction', transactionRoutes)

app.listen(3000, () => {
    console.log('server started')
})