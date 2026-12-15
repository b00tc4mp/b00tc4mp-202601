import { logic } from '../logic/index.js'
import jwt from 'jsonwebtoken'
import { secretKey } from './secretKey.js'

export const authenticateUserMiddleware = (req, res, next) => {
    const username = req.body.username
    const password = req.body.password

    logic.authenticateUser(username, password)
        .then(userId => {
            const token = jwt.sign({ sub: userId }, secretKey, { expiresIn: '1h' });

            res.status(200).json({ success: true, message: 'User authenticated successfully', token: token });
        })
        .catch(next);
}