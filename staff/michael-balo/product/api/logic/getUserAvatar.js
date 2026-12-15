import { User } from '../data/index.js'
import { ValidationError, DatabaseError, NotFoundError } from '../errors.js'

export const getUserAvatar = function (userId) {
    if (typeof userId !== 'string') throw new ValidationError('userId is not a string')
    const normalizedUserId = userId.trim()
    if (normalizedUserId === '') throw new ValidationError('userId is empty')

    return User.findById(normalizedUserId)
        .catch(error => { throw new DatabaseError('Error finding user by ID', { cause: error }) })
        .then(user => {
            if (!user) throw new NotFoundError('user not found')

            return user.avatar
        })
}