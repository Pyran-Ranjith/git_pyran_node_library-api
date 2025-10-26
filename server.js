const express = require('express');
const cors = require('cors');
const db = require('./db');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from public directory
app.use(express.static('public'));

// API Routes (keep your existing routes here)
app.get('/api/members', (req, res) => {
    const query = 'SELECT * FROM members ORDER BY created_at DESC';
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Failed to fetch members' });
        }
        res.json(results);
    });
});

app.get('/api/members/:id', (req, res) => {
    const memberId = req.params.id;
    const query = 'SELECT * FROM members WHERE id = ?';
    
    db.query(query, [memberId], (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Failed to fetch member' });
        }
        
        if (results.length === 0) {
            return res.status(404).json({ error: 'Member not found' });
        }
        
        res.json(results[0]);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});