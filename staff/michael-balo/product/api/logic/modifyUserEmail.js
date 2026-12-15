import { User } from '../data/index.js'
import { ValidationError, DatabaseError, NotFoundError } from '../errors.js'

export const modifyUserEmail = function (userId, email) {
    if (typeof userId !== 'string') throw new ValidationError('userId is not a string')
    const normalizedUserId = userId.trim()
    if (normalizedUserId === '') throw new ValidationError('userId is empty')

    if (typeof email !== 'string') throw new ValidationError('email is not a string')
    const normalizedEmail = email.trim().toLowerCase()
    if (normalizedEmail === '') throw new ValidationError('email is empty')
    const emailRegex = /^(?=.{1,100}$)[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(normalizedEmail)) throw new ValidationError('email format is invalid')

    return User.findById(normalizedUserId)
        .catch(error => { throw new DatabaseError('Error finding user by ID', { cause: error }) })
        .then(user => {
            if (!user) throw new NotFoundError('user not found')

            return User.findByIdAndUpdate(normalizedUserId, { email: normalizedEmail })
                .catch(error => { throw new DatabaseError('Error updating user email', { cause: error }) })
                .then(() => { })
        })
}