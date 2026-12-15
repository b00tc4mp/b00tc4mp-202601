import { logic } from '../logic/index.js'

export const modifyUserEmailMiddleware = (req, res, next) => {
    const newEmail = req.body.email

    logic.modifyUserEmail(req.userId, newEmail)
        .then(() => {
            res.status(200).json({ success: true, message: 'User email modified successfully' });
        })
        .catch(next);
};