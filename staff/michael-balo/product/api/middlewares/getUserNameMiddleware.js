import { logic } from '../logic/index.js'

export const getUserNameMiddleware = (req, res, next) => {
    logic.getUserName(req.userId)
        .then(userName => {
            res.status(200).json({ success: true, userName: userName });
        })
        .catch(next);
}