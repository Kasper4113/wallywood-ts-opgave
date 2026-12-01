import { Router } from 'express'
import { posterController } from '../controllers/posterController.js'

const router = Router()

router.get('/', posterController.getRecords)
router.get('/:id', posterController.getRecord)
router.post('/', posterController.createRecord)
router.put('/:id', posterController.updateRecord)
router.delete('/:id', posterController.deleteRecord)

export const posterRouter = router