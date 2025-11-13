//var nombre (nombre de variable)
//let nombre (nombre de variable)
//const nombre (nombre de constante)

const express = require('express')
const dotenv = require('dotenv').config()
const port = process.env.port || 5000
const connectDB = require('./config/db')
const colors = require('colors')
const {errorHandler} = require('./middleware/errorMiddleware')
const cors = require('cors')

connectDB()

app.use(cors())
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:false}))


app.use('/api/tareas', require('./routes/tareasRoutes'))
app.use('/api/users', require('./routes/usersRoutes'))
app.use(errorHandler)

app.listen(port, () => console.log(`Servidor iniciado en el puerto ${port}`))

//git add. 
//git commit -m "Se le agrego CORS"


//START COMMAND = $node backend/server.js
//VARIABLES DE ENTORNO = NODE_ENV development, JWT_SECRET abc123, MONGO_URI








