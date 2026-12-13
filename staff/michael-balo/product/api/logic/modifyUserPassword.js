import { User } from '../data/index.js'
import { ValidationError, NotFoundError, DatabaseError, CredentialsError } from '../errors.js'
import bcrypt from 'bcryptjs'

const SALT_ROUNDS = 10

export const modifyUserPassword = function (userId, password, newPassword, newPasswordRepeat) {
    if (typeof userId !== 'string') throw new ValidationError('userId is not a string')
    const normalizedUserId = userId.trim()
    if (normalizedUserId === '') throw new ValidationError('userId is empty')

    if (typeof password !== 'string') throw new ValidationError('password is not a string')
    if (password.trim() === '') throw new ValidationError('password is empty')

    if (typeof newPassword !== 'string') throw new ValidationError('new password is not a string')
    if (newPassword.trim() === '') throw new ValidationError('new password is empty')
    const passwordRegex = /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/
    if (Buffer.byteLength(newPassword, 'utf8') > 72) throw new ValidationError('new password is too long')
    if (!passwordRegex.test(newPassword)) throw new ValidationError('new password format is invalid')

    if (typeof newPasswordRepeat !== 'string') throw new ValidationError('new password repeat is not a string')
    if (newPasswordRepeat.trim() === '') throw new ValidationError('new password repeat is empty')

    if (newPassword !== newPasswordRepeat) throw new ValidationError('new passwords do not match')

    return User.findById(normalizedUserId)
        .catch(error => { throw new DatabaseError('Error finding user by ID', { cause: error }) })
        .then(user => {
            if (!user) throw new NotFoundError('user not found')

            return bcrypt.compare(password, user.password)
                .catch(error => { throw new DatabaseError('Error comparing passwords', { cause: error }) })
                .then(match => {
                    if (!match) throw new CredentialsError('wrong password')

                    return bcrypt.hash(newPassword, SALT_ROUNDS)
                        .catch(error => { throw new DatabaseError('Error hashing new password', { cause: error }) })
                        .then(newPasswordHashed => {
                            return User.findByIdAndUpdate(normalizedUserId, { password: newPasswordHashed })
                                .catch(error => { throw new DatabaseError('Error updating user password', { cause: error }) })
                                .then(() => { })
                        })
                })
        })
}