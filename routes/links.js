const express = require('express');
const db = require('../db');

const router = express.Router();

function makeCode() {
    const characters =
        'abcdefghijklmnopqrstuvwxyz0123456789';

    let code;

    do {
        code = '';

        for (let i = 0; i < 6; i++) {
            code += characters[
                Math.floor(Math.random() * characters.length)
            ];
        }
    } while (
    db.prepare('SELECT code FROM links WHERE code = ?').get(code)
    );
    return code;
}

function isValidUrl(value) {
    try {
        const parsed = new URL(value);

        return (
            parsed.protocol === 'http:' ||
            parsed.protocol === 'https:'
        );
    } catch {
        return false;
    }
}

module.exports = () => {

    router.post('/', (req, res) => {
        const { url, alias } = req.body || {};

        if (typeof url !== 'string' || !isValidUrl(url)) {
            return res.status(400).json({
                message: 'Invalid URL'
            });
        }

        let code;

        if (alias !== undefined && alias !== '') {

    if (
        typeof alias !== 'string' ||
        !/^[a-zA-Z0-9]{3,20}$/.test(alias) ||
        alias.toLowerCase() === 'api'
    ) {
        return res.status(400).json({
            message: 'Invalid alias'
        });
    }

    if (db.prepare('SELECT code FROM links WHERE code = ?').get(alias)) {
        return res.status(409).json({
            message: 'Alias already exists'
        });
    }

    code = alias;

} else {
    code = makeCode();
}
     db.prepare(
    'INSERT INTO links (code, url) VALUES (?, ?)'
    ).run(code, url);

    const newLink = db.prepare(
     'SELECT * FROM links WHERE code = ?'
    ).get(code);

     res.status(201).json(newLink);
}); 

router.get('/', (req, res) => {
    const sort = req.query.sort;
    let links;

    if (sort === 'popular') {
        links = db.prepare(`
            SELECT * FROM links
            ORDER BY clicks DESC
        `).all();
    } else {
        links = db.prepare(`
            SELECT * FROM links
            ORDER BY created_at DESC
        `).all();
    }

    res.status(200).json(links);
});

router.get('/:code/stats', (req, res) => {
    const stats = db.prepare(`
        SELECT code, url, clicks, created_at, last_clicked
        FROM links
        WHERE code = ?
    `).get(req.params.code);

    if (!stats) {
        return res.status(404).json({ message: 'Link not found' });
    }

    res.status(200).json(stats);
});

router.get('/:code', (req, res) => {
    const link = db.prepare(
        'SELECT * FROM links WHERE code = ?'
    ).get(req.params.code);

    if (!link) {
        return res.status(404).json({
            message: 'Link not found'
        });
    }

    res.status(200).json(link);
});

    router.put('/:code', (req, res) => {
    const { url } = req.body || {};

    const link = db.prepare(
        'SELECT * FROM links WHERE code = ?'
    ).get(req.params.code);

    if (!link) {
        return res.status(404).json({
            message: 'Link not found'
        });
    }

    if (typeof url !== 'string' || !isValidUrl(url)) {
        return res.status(400).json({
            message: 'Invalid URL'
        });
    }

    db.prepare(
        'UPDATE links SET url = ? WHERE code = ?'
    ).run(url, req.params.code);

    const updatedLink = db.prepare(
        'SELECT * FROM links WHERE code = ?'
    ).get(req.params.code);

    res.status(200).json({
        message: 'Link updated successfully',
        link: updatedLink
    });
});

  router.delete('/:code', (req, res) => {
    const { code } = req.params;

    const link = db.prepare(
        'SELECT * FROM links WHERE code = ?'
    ).get(code);

    if (!link) {
        return res.status(404).json({
            message: 'Link not found'
        });
    }

    db.prepare(
        'DELETE FROM links WHERE code = ?'
    ).run(code);

    res.status(200).json({
        message: 'Link deleted successfully',
        link: link
    });
});

    return router;
}; 