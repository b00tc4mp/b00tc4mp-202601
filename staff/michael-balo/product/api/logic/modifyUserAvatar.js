import { User } from '../data/index.js'
import { ValidationError, DatabaseError, NotFoundError } from '../errors.js'

export const modifyUserAvatar = function (userId, avatar) {
    if (typeof userId !== 'string') throw new ValidationError('userId is not a string')
    const normalizedUserId = userId.trim()
    if (normalizedUserId === '') throw new ValidationError('userId is empty')

    if (typeof avatar !== 'string') throw new ValidationError('avatar is not a string')
    const normalizedAvatar = avatar.trim()
    if (normalizedAvatar === '') throw new ValidationError('avatar is empty')

    return User.findById(normalizedUserId)
        .catch(error => { throw new DatabaseError('Error finding user by ID', { cause: error }) })
        .then(user => {
            if (!user) throw new NotFoundError('user not found')

            return User.findByIdAndUpdate(normalizedUserId, { avatar: normalizedAvatar })
                .catch(error => { throw new DatabaseError('Error updating user avatar', { cause: error }) })
                .then(() => { })
        })
}