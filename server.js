const express = require('express');
const db = require("./db");
const path = require('path');

const app = express();
const PORT = 3000;


const linksRouter = require('./routes/links');

app.use(express.json());

app.use((req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
        console.log(
            req.method,
            req.originalUrl,
            res.statusCode,
            Date.now() - start + 'ms'
        );
    });

    next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/links', linksRouter());

app.get('/:code', (req, res) => {
    const code = req.params.code;

    const link = db.prepare(
        'SELECT * FROM links WHERE code = ?'
    ).get(code);

    if (!link) {
        return res.status(404).send('Link not found');
    }

    db.prepare(`
        UPDATE links
        SET clicks = clicks + 1,
            last_clicked = CURRENT_TIMESTAMP
        WHERE code = ?
    `).run(code);

    res.redirect(link.url);
});
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: 'Internal Server Error'
    });
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});