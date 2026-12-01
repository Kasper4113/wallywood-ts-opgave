import { Router } from 'express'
import { genrePosterRelController } from '../controllers/genrePosterRelController.js'

const router = Router()

router.get('/', genrePosterRelController.getRecords)
router.get('/:genreId/:posterId', genrePosterRelController.getRecord)
router.post('/', genrePosterRelController.createRecord)
router.put('/:genreId/:posterId', genrePosterRelController.updateRecord)
router.delete('/:genreId/:posterId', genrePosterRelController.deleteRecord)

export const genrePosterRelRouter = router
