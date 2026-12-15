import express from 'express'
import cors from "cors"
import mongoose from 'mongoose'
import { errorsHandler } from './errorsHandler.js'

import {

    verifyTokenMiddleware,
    validateUserIdParamMiddleware,
    registerUserMiddleware,
    authenticateUserMiddleware,
    getUserNameMiddleware,
    getUserAvatarMiddleware,
    modifyUserNameMiddleware,
    modifyUserEmailMiddleware,
    modifyUserUsernameMiddleware,
    modifyUserPasswordMiddleware,
    modifyUserAvatarMiddleware,
    removeUserMiddleware,
    addMemoMiddleware,
    getMemosMiddleware,
    getMemoMiddleware,
    modifyMemoMiddleware,
    removeMemoMiddleware

} from './middlewares/index.js'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {

        const server = express();

        server.use(cors())

        server.use(express.json())

        // CREATE NEW USER (POST REQUEST)
        server.post('/users', registerUserMiddleware);

        // AUTHENTICATE USER (POST REQUEST)
        server.post('/users/authenticate', authenticateUserMiddleware);

        // GET USER INFO (GET REQUEST)
        server.get('/users/:userId/username', verifyTokenMiddleware, validateUserIdParamMiddleware, getUserNameMiddleware);

        // GET USER AVATAR (GET REQUEST)
        server.get('/users/:userId/avatar', verifyTokenMiddleware, validateUserIdParamMiddleware, getUserAvatarMiddleware);

        // MODIFY USER NAME (PUT REQUEST)
        server.patch('/users/:userId/name', verifyTokenMiddleware, validateUserIdParamMiddleware, modifyUserNameMiddleware);

        // MODIFY USER EMAIL (PUT REQUEST)
        server.patch('/users/:userId/email', verifyTokenMiddleware, validateUserIdParamMiddleware, modifyUserEmailMiddleware);

        // MODIFY USER USERNAME (PUT REQUEST)
        server.patch('/users/:userId/username', verifyTokenMiddleware, validateUserIdParamMiddleware, modifyUserUsernameMiddleware);

        // MODIFY USER PASSWORD (PUT REQUEST)
        server.patch('/users/:userId/password', verifyTokenMiddleware, validateUserIdParamMiddleware, modifyUserPasswordMiddleware);

        // MODIFY USER AVATAR
        server.patch('/users/:userId/avatar', verifyTokenMiddleware, validateUserIdParamMiddleware, modifyUserAvatarMiddleware);

        // DELETE USER (DELETE REQUEST)
        server.delete('/users/:userId', verifyTokenMiddleware, validateUserIdParamMiddleware, removeUserMiddleware);

        // CREATE NEW MEMO (POST REQUEST)
        server.post('/users/:userId/memos', verifyTokenMiddleware, validateUserIdParamMiddleware, addMemoMiddleware);

        // GET USER MEMOS (GET REQUEST)
        server.get('/users/:userId/memos', verifyTokenMiddleware, validateUserIdParamMiddleware, getMemosMiddleware);

        //GET ONLY 1 MEMO FROM THE USER (GET REQUEST)
        server.get('/users/:userId/memos/:memoId', verifyTokenMiddleware, validateUserIdParamMiddleware, getMemoMiddleware);

        // MODIFY MEMO (PATCH REQUEST)
        server.patch('/users/:userId/memos/:memoId', verifyTokenMiddleware, validateUserIdParamMiddleware, modifyMemoMiddleware);

        // DELETE MEMO (DELETE REQUEST)
        server.delete('/users/:userId/memos/:memoId', verifyTokenMiddleware, validateUserIdParamMiddleware, removeMemoMiddleware);

        server.use(errorsHandler);

        server.listen(3000, () => {
            console.log('Server is running on port 3000');
        });

    })
