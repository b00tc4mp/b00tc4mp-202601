import { User } from '../data/index.js'
import { ValidationError, DatabaseError, NotFoundError } from '../errors.js'

export const modifyUserName = function (userId, name) {
    if (typeof userId !== 'string') throw new ValidationError('userId is not a string')
    const normalizedUserId = userId.trim()
    if (normalizedUserId === '') throw new ValidationError('userId is empty')

    if (typeof name !== 'string') throw new ValidationError('name is not a string')
    const normalizedName = name.trim()
    if (normalizedName === '') throw new ValidationError('name is empty')
    const nameRegex = /^(?=.{3,30}$)[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u
    if (!nameRegex.test(normalizedName)) throw new ValidationError('name format is invalid')

    return User.findById(normalizedUserId)
        .catch(error => { throw new DatabaseError('Error finding user by ID', { cause: error }) })
        .then(user => {
            if (!user) throw new NotFoundError('user not found')

            return User.findByIdAndUpdate(normalizedUserId, { name: normalizedName })
                .catch(error => { throw new DatabaseError('Error updating user name', { cause: error }) })
                .then(() => { })
        })
}