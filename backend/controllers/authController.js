const {db, run, get } = require('../models')
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const createToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    })
}

const registerUser = async (req, res) => {
    const { username, password, role } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: "Please enter all fields" })
    }

    try {
        db.get('SELECT id FROM users WHERE username = ?', [username], async (err, user) => {
            if (user) {
                return res.status(400).json({ message: "User already exists" })
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            db.run(
                'INSERT INTO users(username, password, role) VALUES(?,?,?)',
                [username, hashedPassword, role || 'user'],
                function (err) {
                    if (err) {
                        return res.status(500).json({ message: 'Server side error' })
                    }
                    const token = createToken(this.lastID, role || 'user')
                    res.status(201).json({
                        token,
                        user: { id: this.lastID, username, role: role || 'user' }
                    })
                }
            )
        })
    } catch (err) {
        res.status(500).json({ message: 'Server error : ' + err.message })
    }
}

const loginUser = async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: 'Please enter all fields' });
    }

    try {
        db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
            if (!user) {
                return res.status(400).json({ message: 'Invalid credentials' });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: 'Invalid credentials' });
            }

            const token = createToken(user.id, user.role);
            res.json({
                token,
                user: { id: user.id, username: user.username, role: user.role }
            });
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
};

module.exports = { registerUser, loginUser };
