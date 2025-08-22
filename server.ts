import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import routes from './routes'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const port = process.env.PORT || 3000

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.set('view cache', false)

app.use(express.static(path.join(__dirname, 'public')))

app.use('/', routes)

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`)
    console.log('Server started with latest changes!')
})
