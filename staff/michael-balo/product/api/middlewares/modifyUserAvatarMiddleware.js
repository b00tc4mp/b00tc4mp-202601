import { logic } from '../logic/index.js'

export const modifyUserAvatarMiddleware = (req, res, next) => {
    const avatar = req.body.avatar

    logic.modifyUserAvatar(req.userId, avatar)
        .then(() => {
            res.status(200).json({ success: true, message: 'User avatar modified successfully' });
        })
        .catch(next);
};