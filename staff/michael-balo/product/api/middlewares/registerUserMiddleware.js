import { logic } from '../logic/index.js'

export const registerUserMiddleware = (req, res, next) => {
    const newUser = req.body;
    const { name, email, username, password, passwordRepeat } = newUser;

    logic.registerUser(name, email, username, password, passwordRepeat)
        .then(() => {
            res.status(201).json({ success: true, message: 'User created successfully' });
        })
        .catch(next);
} 