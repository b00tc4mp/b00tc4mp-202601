import { logic } from '../logic/index.js'

export const removeUserMiddleware = (req, res, next) => {
    const password = req.body.password

    logic.removeUser(req.userId, password)
        .then(() => {
            res.status(200).json({ success: true, message: 'User deleted successfully' });
        })
        .catch(next);

};