import { logic } from '../logic/index.js'

export const getUserAvatarMiddleware = (req, res, next) => {

    logic.getUserAvatar(req.userId)
        .then(avatar => {
            res.status(200).json({ success: true, avatar: avatar });
        })
        .catch(next);
};