const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authenticateToken, authorize } = require('../middleware/auth');


router.post('/', authenticateToken, authorize(['admin', 'editor', 'author']), async (req, res) => {
    const { title, content } = req.body;
    const result = await pool.query(
        'INSERT INTO articles (title, content, author_id) VALUES ($1, $2, $3) RETURNING *',
        [title, content, req.user.id]
    );
    res.status(201).json(result.rows[0]);
});


router.put('/:id', authenticateToken, authorize(['admin', 'editor', 'author']), async (req, res) => {
    const { id } = req.params;
    const article = await pool.query('SELECT * FROM articles WHERE id = $1', [id]);

    if (article.rows.length === 0) return res.status(404).json({ message: "Статтю не знайдено" });


    if (req.user.role === 'author' && article.rows[0].author_id !== req.user.id) {
        return res.status(403).json({ message: "Це не ваша стаття!" });
    }

    const updated = await pool.query(
        'UPDATE articles SET title = $1, content = $2 WHERE id = $3 RETURNING *',
        [req.body.title, req.body.content, id]
    );
    res.json(updated.rows[0]);
});

module.exports = router;