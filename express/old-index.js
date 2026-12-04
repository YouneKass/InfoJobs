import express from 'express'
import jobs from './jobs.json' with { type: 'json' } 
import { DEFAULT } from './config.js'

const PORT = process.env.PORT ?? DEFAULT.PORT
const app = express()

app.get('/', (req, res) => {
  return res.send({ message: 'Hello world' })
})

app.get('/health', (req, res) => {
  return res.json({
    status: 'ok',
    uptime: process.uptime()
  })
})

//No es un Idempotente
app.post('/jobs', (req, res) => {
  //TODO
})

//Reemplazar un recurso completo
app.put('/jobs/:id', (req, res) => {
  //TODO
})

//Actualizar parcialmente un recurso
app.patch('/jobs/:id', (req, res) => {
  //TODO
})

app.delete('/jobs/:id', (req, res) => {
  //TODO
})

app.listen(PORT, () => {
  console.log(`Servidor levantado en http://localhost:${PORT}`)
})