import { logic } from '../logic/index.js'

export const modifyUserPasswordMiddleware = (req, res, next) => {
    const { password, newPassword, newPasswordRepeat } = req.body

    logic.modifyUserPassword(req.userId, password, newPassword, newPasswordRepeat)
        .then(() => {
            res.status(200).json({ success: true, message: 'User password modified successfully' });
        })
        .catch(next);
};