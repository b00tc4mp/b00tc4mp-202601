import { User } from '../data/index.js'
import { ValidationError, DatabaseError, NotFoundError, CredentialsError } from '../errors.js'
import bcrypt from 'bcryptjs'

export const authenticateUser = function (username, password) {
    if (typeof username !== 'string') throw new ValidationError('username is not a string')
    const normalizedUsername = username.trim().toLowerCase()
    if (normalizedUsername === '') throw new ValidationError('username is empty')
    const usernameRegex = /^(?=.{3,20}$)[a-zA-Z0-9_]+$/
    if (!usernameRegex.test(normalizedUsername)) throw new ValidationError('username format is invalid')

    if (typeof password !== 'string') throw new ValidationError('password is not a string')
    if (password.trim() === '') throw new ValidationError('password is empty')
    const passwordRegex = /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/
    if (Buffer.byteLength(password, 'utf8') > 72) throw new ValidationError('password is too long')
    if (!passwordRegex.test(password)) throw new ValidationError('password format is invalid')

    return User.findOne({ username: normalizedUsername })
        .catch(error => { throw new DatabaseError('Error finding user by username', { cause: error }) })
        .then(user => {
            if (!user) throw new NotFoundError('user not found')

            return bcrypt.compare(password, user.password)
                .catch(error => { throw new DatabaseError('Error comparing passwords', { cause: error }) })
                .then(match => {
                    if (!match) throw new CredentialsError('wrong password')

                    return user.id
              })
        })
}