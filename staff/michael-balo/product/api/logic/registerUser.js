import { User } from '../data/index.js'
import { ValidationError, DuplicityError, DatabaseError } from '../errors.js'
import bcrypt from 'bcryptjs'

const SALT_ROUNDS = 10

export const registerUser = function (name, email, username, password, passwordRepeat) {
    if (typeof name !== 'string') throw new ValidationError('name is not a string')
    const normalizedName = name.trim()
    if (normalizedName === '') throw new ValidationError('name is empty')
    const nameRegex = /^(?=.{3,30}$)[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u
    if (!nameRegex.test(normalizedName)) throw new ValidationError('name format is invalid')

    if (typeof email !== 'string') throw new ValidationError('email is not a string')
    const normalizedEmail = email.trim().toLowerCase()
    if (normalizedEmail === '') throw new ValidationError('email is empty')
    const emailRegex = /^(?=.{1,100}$)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/
    if (!emailRegex.test(normalizedEmail)) throw new ValidationError('email format is invalid')

    if (typeof username !== 'string') throw new ValidationError('username is not a string')
    const normalizedUsername = username.trim().toLowerCase()
    if (normalizedUsername === '') throw new ValidationError('username is empty')
    const usernameRegex = /^(?=.{3,20}$)[a-z0-9_-]+$/
    if (!usernameRegex.test(normalizedUsername)) throw new ValidationError('username format is invalid')

    if (typeof password !== 'string') throw new ValidationError('password is not a string')
    if (password.trim() === '') throw new ValidationError('password is empty')
    const passwordRegex = /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/
    if (Buffer.byteLength(password, 'utf8') > 72) throw new ValidationError('password is too long')
    if (!passwordRegex.test(password)) throw new ValidationError('password format is invalid')

    if (typeof passwordRepeat !== 'string') throw new ValidationError('passwordRepeat is not a string')
    if (passwordRepeat.trim() === '') throw new ValidationError('passwordRepeat is empty')

    if (password !== passwordRepeat) throw new ValidationError('passwords do not match')

    return User.findOne({ email: normalizedEmail })
        .catch(error => { throw new DatabaseError('Error finding user by email', { cause: error }) })
        .then(user => {
            if (user) throw new DuplicityError('user with email already exists')

            return User.findOne({ username: normalizedUsername })
                .catch(error => { throw new DatabaseError('Error finding user by username', { cause: error }) })
                .then(user => {
                    if (user) throw new DuplicityError('user with username already exists')

                    return bcrypt.hash(password, SALT_ROUNDS)
                        .catch(error => { throw new DatabaseError('Error hashing password', { cause: error }) })
                        .then(hashedPassword => {
                            const user = {
                                name: normalizedName,
                                email: normalizedEmail,
                                username: normalizedUsername,
                                password: hashedPassword
                            }

                            return User.create(user)
                                .catch(error => {
                                    if (error.code === 11000) throw new DuplicityError('user with email or username already exists')
                                    throw new DatabaseError('Error inserting user', { cause: error })
                                })
                                .then(() => { })
                        })
                })
        })
}
