import { logic } from '../logic/index.js'

export const addMemoMiddleware = (req, res, next) => {
    const { subject, body } = req.body

    logic.addMemo(req.userId, subject, body)
        .then(() => {
            res.status(201).json({ success: true, message: 'Memo created successfully' });
        })
        .catch(next);
};