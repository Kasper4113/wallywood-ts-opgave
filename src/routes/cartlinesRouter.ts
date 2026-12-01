import { Router } from 'express'
import { cartlinesController } from '../controllers/cartlinesController.js'

const router = Router()

router.get('/', cartlinesController.getRecords)
router.get('/:id', cartlinesController.getRecord)
router.post('/', cartlinesController.createRecord)
router.put('/:id', cartlinesController.updateRecord)
router.delete('/:id', cartlinesController.deleteRecord)

export const cartlinesRouter = router