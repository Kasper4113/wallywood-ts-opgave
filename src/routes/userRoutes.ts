import { Router } from 'express'
import { userController } from '../controllers/userController.js'

const router = Router()

router.get('/', userController.createRecord)
router.get('/:id', userController.createRecord)
router.post('/', userController.createRecord)
router.put('/:id', userController.createRecord)
router.delete('/:id', userController.createRecord)

export const userRouter = router