import { logic } from '../logic/index.js'

export const getMemosMiddleware = (req, res, next) => {

    logic.getMemos(req.userId)
        .then(memos => {
            res.status(200).json({ success: true, memos: memos });
        })
        .catch(next);
};
