import { Router } from 'express'
import { userRatingsController } from '../controllers/userRatingsController.js'

const router = Router()

router.get('/', userRatingsController.getRecords)
router.get('/:id', userRatingsController.getRecord)
router.post('/', userRatingsController.createRecord)
router.put('/:id', userRatingsController.updateRecord)
router.delete('/:id', userRatingsController.deleteRecord)

export const userRatingsRouter = router