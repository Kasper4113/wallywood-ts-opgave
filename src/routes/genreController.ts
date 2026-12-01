import { Router } from 'express'
import { genreController } from '../controllers/genreController.js'

const router = Router()

router.get('/', genreController.getRecords)
router.get('/:id', genreController.getRecord)
router.post('/', genreController.createRecord)
router.put('/:id', genreController.updateRecord)
router.delete('/:id', genreController.deleteRecord)

export const genreRouter = router