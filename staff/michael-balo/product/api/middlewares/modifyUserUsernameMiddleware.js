import { logic } from '../logic/index.js'

export const modifyUserUsernameMiddleware = (req, res, next) => {
    const newUsername = req.body.username

    logic.modifyUserUsername(req.userId, newUsername)
        .then(() => {
            res.status(200).json({ success: true, message: 'User username modified successfully' });
        })
        .catch(next);
};