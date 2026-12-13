import { User } from '../data/index.js'
import { ValidationError, DatabaseError, NotFoundError, DuplicityError } from '../errors.js'

export const modifyUserUsername = function (userId, username) {
    if (typeof userId !== 'string') throw new ValidationError('userId is not a string')
    const normalizedUserId = userId.trim()
    if (normalizedUserId === '') throw new ValidationError('userId is empty')

    if (typeof username !== 'string') throw new ValidationError('username is not a string')
    const normalizedUsername = username.trim().toLowerCase()
    if (normalizedUsername === '') throw new ValidationError('username is empty')
    const usernameRegex = /^(?=.{3,20}$)[a-zA-Z0-9_]+$/
    if (!usernameRegex.test(normalizedUsername)) throw new ValidationError('username format is invalid')

    return User.findById(normalizedUserId)
        .catch(error => { throw new DatabaseError('Error finding user by ID', { cause: error }) })
        .then(user => {
            if (!user) throw new NotFoundError('user not found')

            return User.findByIdAndUpdate(normalizedUserId, { username: normalizedUsername })
                .catch(error => {
                    if (error.code === 11000) {
                        throw new DuplicityError('username already exists')
                    }

                    throw new DatabaseError('Error updating user username', { cause: error })
                })
        })
}
