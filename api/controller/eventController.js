// Example usage of models - EventModel
import * as eventModel from '../models/eventModel.js'

export const createEventController = async (req, res) => {
  try {
    const event = await eventModel.createEvent(req.body)

    res.status(201).json({
      success: true,
      data: event
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
}