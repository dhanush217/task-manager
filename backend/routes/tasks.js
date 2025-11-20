const express = require('express');
const db = require('../database');
const { authenticateToken, requireRole } = require('../middleware/auth');
const { validateTaskCreation, validateTaskUpdate } = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Create a new task
router.post('/', validateTaskCreation, (req, res) => {
  const { title, description, status = 'pending' } = req.body;
  const createdBy = req.user.id;

  const query = 'INSERT INTO tasks (title, description, status, created_by) VALUES (?, ?, ?, ?)';
  
  db.run(query, [title, description, status, createdBy], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to create task' });
    }

    // Return the created task with user info
    const selectQuery = `
      SELECT t.*, u.username as created_by_username, u.email as created_by_email
      FROM tasks t
      JOIN users u ON t.created_by = u.id
      WHERE t.id = ?
    `;
    
    db.get(selectQuery, [this.lastID], (err, task) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch created task' });
      }

      res.status(201).json({
        message: 'Task created successfully',
        task
      });
    });
  });
});

// Get tasks based on user role
router.get('/', (req, res) => {
  let query;
  let params = [];

  if (req.user.role === 'admin') {
    // Admin can see all tasks
    query = `
      SELECT t.*, u.username as created_by_username, u.email as created_by_email
      FROM tasks t
      JOIN users u ON t.created_by = u.id
      ORDER BY t.created_at DESC
    `;
  } else {
    // Regular users can only see their own tasks
    query = `
      SELECT t.*, u.username as created_by_username, u.email as created_by_email
      FROM tasks t
      JOIN users u ON t.created_by = u.id
      WHERE t.created_by = ?
      ORDER BY t.created_at DESC
    `;
    params = [req.user.id];
  }

  db.all(query, params, (err, tasks) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch tasks' });
    }

    res.json({ tasks });
  });
});

// Get specific task
router.get('/:id', (req, res) => {
  const taskId = req.params.id;

  let query = `
    SELECT t.*, u.username as created_by_username, u.email as created_by_email
    FROM tasks t
    JOIN users u ON t.created_by = u.id
    WHERE t.id = ?
  `;
  let params = [taskId];

  // If not admin, user can only access their own tasks
  if (req.user.role !== 'admin') {
    query += ' AND t.created_by = ?';
    params.push(req.user.id);
  }

  db.get(query, params, (err, task) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch task' });
    }

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ task });
  });
});

// Update task
router.put('/:id', validateTaskUpdate, (req, res) => {
  const taskId = req.params.id;
  const { title, description, status } = req.body;

  // First check if user owns the task (unless admin)
  let checkQuery = 'SELECT * FROM tasks WHERE id = ?';
  let checkParams = [taskId];

  if (req.user.role !== 'admin') {
    checkQuery += ' AND created_by = ?';
    checkParams.push(req.user.id);
  }

  db.get(checkQuery, checkParams, (err, task) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!task) {
      return res.status(404).json({ error: 'Task not found or access denied' });
    }

    // Update the task
    const updates = [];
    const values = [];

    if (title !== undefined) {
      updates.push('title = ?');
      values.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      values.push(description);
    }
    if (status !== undefined) {
      updates.push('status = ?');
      values.push(status);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    values.push(taskId);
    if (req.user.role !== 'admin') {
      values.push(req.user.id);
    }

    const updateQuery = `UPDATE tasks SET ${updates.join(', ')} WHERE id = ?${
      req.user.role !== 'admin' ? ' AND created_by = ?' : ''
    }`;

    db.run(updateQuery, values, function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update task' });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Task not found or access denied' });
      }

      // Return updated task
      const selectQuery = `
        SELECT t.*, u.username as created_by_username, u.email as created_by_email
        FROM tasks t
        JOIN users u ON t.created_by = u.id
        WHERE t.id = ?
      `;

      db.get(selectQuery, [taskId], (err, updatedTask) => {
        if (err) {
          return res.status(500).json({ error: 'Failed to fetch updated task' });
        }

        res.json({
          message: 'Task updated successfully',
          task: updatedTask
        });
      });
    });
  });
});

// Delete task
router.delete('/:id', (req, res) => {
  const taskId = req.params.id;

  // Check if user can delete this task
  let query = 'SELECT * FROM tasks WHERE id = ?';
  let params = [taskId];

  if (req.user.role !== 'admin') {
    query += ' AND created_by = ?';
    params.push(req.user.id);
  }

  db.get(query, params, (err, task) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!task) {
      return res.status(404).json({ error: 'Task not found or access denied' });
    }

    // Delete the task
    const deleteQuery = req.user.role === 'admin' 
      ? 'DELETE FROM tasks WHERE id = ?'
      : 'DELETE FROM tasks WHERE id = ? AND created_by = ?';

    const deleteParams = req.user.role === 'admin' 
      ? [taskId] 
      : [taskId, req.user.id];

    db.run(deleteQuery, deleteParams, function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to delete task' });
      }

      res.json({ message: 'Task deleted successfully' });
    });
  });
});

module.exports = router;