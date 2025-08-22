import { Request, Response } from 'express'
import express from 'express'

const router = express.Router()

router.get('/', (req: Request, res: Response) => {
    const data = { red: 'Sola ' }
    console.log('Rendering with yyyyydata:', data)
    res.render('pages/index', data)
})
router.get('/:shortname', (req: Request, res: Response) => {
    const data = { red: 'Sola ', shortname: req.params.shortname }
    console.log('Rendering with data:', data)
    res.render('pages/index', data)
})

router.get('/speakers', (req: Request, res: Response) => {
    const data = { userName: 'Sola' }
    console.log('Rendering with data:', data)
    res.render('pages/speakers', data)
})

export default router