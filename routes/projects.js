const express  = require('express');
const router   = express.Router();
const projects = require('../data/projects');

/**
 * GET /api/projects
 * Returns the full project list as JSON.
 * Optional query: ?tag=AWS  (case-insensitive filter on tags array)
 */
router.get('/', (req, res) => {
  const { tag } = req.query;

  let result = projects;

  if (tag) {
    const filter = tag.toLowerCase();
    result = projects.filter(p =>
      p.tags.some(t => t.toLowerCase() === filter)
    );
  }

  res.status(200).json({
    success: true,
    count:   result.length,
    data:    result,
  });
});

/**
 * GET /api/projects/:id
 * Returns a single project by numeric id.
 */
router.get('/:id', (req, res) => {
  const id      = parseInt(req.params.id, 10);
  const project = projects.find(p => p.id === id);

  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found.' });
  }

  res.status(200).json({ success: true, data: project });
});

module.exports = router;
