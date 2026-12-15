import { logic } from '../logic/index.js'

export const removeMemoMiddleware = (req, res, next) => {
    const memoId = req.params.memoId

    logic.removeMemo(req.userId, memoId)
        .then(() => {
            res.status(200).json({ success: true, message: 'Memo deleted successfully' });
        })
        .catch(next);
};