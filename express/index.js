import express from 'express'
import jobs from './jobs.json' with { type: 'json' } 
import { DEFAULT } from './config.js'

const PORT = process.env.PORT ?? DEFAULT.PORT
const app = express()

app.use((req, res, next) => {
  const timeString = new Date().toLocaleTimeString()
  console.log(`[${timeString}] ${req.method} ${req.url}`)  
  next()
})

app.get('/', (req, res) => {
  return res.send({ message: 'Hello world' })
})

app.get('/health', (req, res) => {
  return res.json({
    status: 'ok',
    uptime: process.uptime()
  })
})

// CRUD: Create, Read, Update, Delete

app.get('/jobs', (req, res) => {
  const { text, title, level, limit = DEFAULT.LIMIT_PAGINATION, technology, offset = DEFAULT.LIMIT_OFFSET } = req.query

  let filteredJobs = jobs

  if (text) {
    const searchTerm = text.toLowerCase()
    filteredJobs = filteredJobs.filter(job => 
      job.titulo.toLowerCase().includes(searchTerm) || job.description.toLowerCase().includes(searchTerm)
    )
  }

  if (technology) {
    filteredJobs = filteredJobs.filter(job =>
      job.tecnologias.includes(technology)
    )
  }

  const limitNumber = Number(limit)
  const offsetNumber = Number(offset)

  const paginatedJobs = filteredJobs.slice(offsetNumber, offsetNumber + limitNumber)

  return res.json(paginatedJobs)
})

//Idempotente: porque el sistema queda igual si llamas varias veces
app.get('/jobs/:id', (req, res) => {
  const { id } = req.params

  const job = jobs.find(job => job.id === id)

  if (!job) {
    return res.status(404).json({ error: 'Job not found' })
  }

  return res.json(job)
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

//Opcional -> /acd o /abcd
app.get('/a{b}cd', (req, res) => {
  return res.send('abcd o acd')
})

//comodín
app.get('/bb*bb', (req, res) => {
  return res.send('bb*bb')
})

//Rutas más largas que no sabes como terminan
app.get('/file/*filename', (req, res) => {
  return res.send('file/*')
})

//Usar Regex -> no recomendado
app.get(/.*fly$/, (req, res) => {
  return res.send('Terminan con fly')
})

app.listen(PORT, () => {
  console.log(`Servidor levantado en http://localhost:${PORT}`)
})