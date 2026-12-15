import jwt from 'jsonwebtoken'
import { secretKey } from './secretKey.js'

export const verifyTokenMiddleware = function (req, res, next) {
    const authHeader = req.headers.authorization
    const token = authHeader && authHeader.split(' ')[1]

    if (!token) {
        return res.status(401).json({ success: false, message: 'No token provided' })
    }

    try {
        const decoded = jwt.verify(token, secretKey)
        req.userId = decoded.sub
        next()

    } catch (error) {
        return res.status(401).json({ success: false, message: 'Invalid or expired token' })
    }
}