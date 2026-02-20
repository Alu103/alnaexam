const express = require('express')
const Task = require('../models/Task')
const ensureAuthenticated = require('../middleware/authMiddleware')

const router = express.Router()

router.use(ensureAuthenticated)

router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({ owner: req.session.userId }).sort({ createdAt: -1 })
    res.json(tasks)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body
    if (!title) return res.status(400).json({ error: 'Title required' })
    const task = new Task({ title, description, owner: req.session.userId })
    await task.save()
    res.status(201).json(task)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.session.userId })
    if (!task) return res.status(404).json({ error: 'Not found' })
    const { title, description, completed } = req.body
    if (title !== undefined) task.title = title
    if (description !== undefined) task.description = description
    if (completed !== undefined) task.completed = completed
    await task.save()
    res.json(task)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.session.userId })
    if (!task) return res.status(404).json({ error: 'Not found' })
    res.json({ message: 'Deleted' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
