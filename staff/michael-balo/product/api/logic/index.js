import { registerUser } from './registerUser.js'
import { authenticateUser } from './authenticateUser.js'
import { getUserName } from './getUserName.js'
import { getUserAvatar } from './getUserAvatar.js'
import { modifyUserName } from './modifyUserName.js'
import { modifyUserEmail } from './modifyUserEmail.js'
import { modifyUserUsername } from './modifyUserUsername.js'
import { modifyUserPassword } from './modifyUserPassword.js'
import { modifyUserAvatar } from './modifyUserAvatar.js'
import { removeUser } from './removeUser.js'
import { addMemo } from './addMemo.js'
import { getMemos } from './getMemos.js'
import { getMemo } from './getMemo.js'
import { modifyMemo } from './modifyMemo.js'
import { removeMemo } from './removeMemo.js'

export const logic = {
    registerUser,
    authenticateUser,
    getUserName,
    getUserAvatar,
    modifyUserName,
    modifyUserEmail,
    modifyUserUsername,
    modifyUserPassword,
    modifyUserAvatar,
    removeUser,
    addMemo,
    getMemos,
    getMemo,
    modifyMemo,
    removeMemo
}