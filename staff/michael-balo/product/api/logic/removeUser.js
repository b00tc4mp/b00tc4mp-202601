import { User } from '../data/index.js'
import { ValidationError, DatabaseError, NotFoundError, CredentialsError } from '../errors.js'
import bcrypt from 'bcryptjs'

export const removeUser = function (userId, password) {
        if (typeof userId !== 'string') throw new ValidationError('userId is not a string')
        const normalizedUserId = userId.trim()
        if (normalizedUserId === '') throw new ValidationError('userId is empty')

        if (typeof password !== 'string') throw new ValidationError('password is not a string')
        if (password.trim() === '') throw new ValidationError('password is empty')

        return User.findById(normalizedUserId)
            .catch(error => { throw new DatabaseError('Error finding user by ID', { cause: error }) })
            .then(user => {
                if (!user) throw new NotFoundError('user not found')

                return bcrypt.compare(password, user.password)
                    .catch(error => { throw new DatabaseError('Error comparing passwords', { cause: error }) })
                    .then(match => {
                        if (!match) throw new CredentialsError('wrong password')
                        return User.findByIdAndDelete(normalizedUserId)
                            .catch(error => { throw new DatabaseError('Error deleting user', { cause: error }) })
                            .then(() => { })
                    })
            })
    }