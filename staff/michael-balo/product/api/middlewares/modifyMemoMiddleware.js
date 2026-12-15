import { logic } from '../logic/index.js'

export const modifyMemoMiddleware = (req, res, next) => {
    const memoId = req.params.memoId
    const { subject, body } = req.body

    logic.modifyMemo(req.userId, memoId, subject, body)
        .then(() => {
            res.status(200).json({ success: true, message: 'Memo modified successfully' });
        })
        .catch(next);
};