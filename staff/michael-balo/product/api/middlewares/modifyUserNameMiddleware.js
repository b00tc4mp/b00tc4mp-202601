import { logic } from '../logic/index.js'

export const modifyUserNameMiddleware = (req, res, next) => {
    const newName = req.body.name

    logic.modifyUserName(req.userId, newName)
        .then(() => {
            res.status(200).json({ success: true, message: 'User name modified successfully' });
        })
        .catch(next);
};