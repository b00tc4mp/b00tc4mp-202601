export const validateUserIdParamMiddleware = function (req, res, next) {

    if (req.userId !== req.params.userId) {
        return res.status(403).json({ success: false, message: 'Forbidden' })
    }

    next()
}