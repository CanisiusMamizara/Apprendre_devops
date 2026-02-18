const validate = (req, res, next) => {
    const { title } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
        return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
    }

    if (title.trim().length > 200) {
        return res.status(400).json({ error: 'Title cannot exceed 200 characters' });
    }

    req.body.title = title.trim();
    next();
};

module.exports = validate;
