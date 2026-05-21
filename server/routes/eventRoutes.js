// Usage of Models and Controller
import express from 'express'
import {
  createEventController
} from '../controllers/eventController.js'

const router = express.Router()

router.post('/', createEventController)

export default router