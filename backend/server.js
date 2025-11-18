const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
const port = 3000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '1234', // CHECK YOUR PASSWORD
    database: 'hall_complaints_db'
};

let pool;
async function initializeDatabase() {
    try {
        pool = await mysql.createPool(dbConfig);
        console.log('✅ Connected to MySQL.');
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
    }
}
initializeDatabase();

// --- AUTH ENDPOINT ---
app.post('/api/login', async (req, res) => {
    const { username, password, role } = req.body;
    try {
        const query = 'SELECT id, username, role FROM users WHERE username = ? AND password = ? AND role = ?';
        const [rows] = await pool.execute(query, [username, password, role]);

        if (rows.length > 0) {
            res.json(rows[0]);
        } else {
            res.status(401).json({ error: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// --- COMPLAINT ENDPOINTS ---

// GET: Modified to handle Privacy (Student vs Teacher)
app.get('/api/complaints', async (req, res) => {
    const { role, userId } = req.query; // We get these from the frontend URL params

    try {
        let query = 'SELECT * FROM complaints';
        let params = [];

        // IF STUDENT: Only show complaints created by this user_id (account id)
        if (role === 'student') {
            query += ' WHERE user_id = ?';
            params.push(userId);
        }
        
        query += ' ORDER BY created_at DESC';

        const [rows] = await pool.execute(query, params);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch complaints' });
    }
});

// POST: Modified for new Schema (Student ID, Category, Dropdowns)
app.post('/api/complaints', async (req, res) => {
    const { hallName, roomNumber, studentId, category, description, userId } = req.body;
    
    try {
        const [result] = await pool.execute(
            'INSERT INTO complaints (hall_name, room_number, student_id, category, description, user_id, status) VALUES (?, ?, ?, ?, ?, ?, "New")',
            [hallName, roomNumber, studentId, category, description, userId]
        );
        
        res.status(201).json({ 
            id: result.insertId, 
            hall_name: hallName, 
            room_number: roomNumber, 
            student_id: studentId,
            category,
            description, 
            user_id: userId, 
            status: 'New', 
            created_at: new Date() 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PATCH: Modified to add Teacher Note
app.patch('/api/complaints/:id', async (req, res) => {
    const { id } = req.params;
    const { status, teacherNote } = req.body;

    try {
        await pool.execute(
            'UPDATE complaints SET status = ?, teacher_note = ? WHERE id = ?', 
            [status, teacherNote || null, id]
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => console.log(`Server running on port ${port}`));