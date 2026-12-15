import { logic } from '../logic/index.js'

export const getMemoMiddleware = (req, res, next) => {
    const memoId = req.params.memoId

    logic.getMemo(req.userId, memoId)
        .then(memo => {
            res.status(200).json({ success: true, memo: memo });
        })
        .catch(next);
};