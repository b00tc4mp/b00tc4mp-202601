import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { User } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('removeUser', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
    })

    it('should remove an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        return bcrypt.hash(password, 10)
            .then(hash => User.create({ name, email, username, password: hash }))
            .then(user => {
                return logic.removeUser(user._id.toString(), password)
                    .then(() => User.findById(user._id))
                    .then(result => {
                        expect(result).to.equal(null)
                    })
            })
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.removeUser(123, 'password123')).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.removeUser('', 'password123')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if password is not a string', () => {
        expect(() => logic.removeUser('someUserId', 123)).to.throw(ValidationError, 'password is not a string')
    })

    it('should fail if password is empty', () => {
        expect(() => logic.removeUser('someUserId', '')).to.throw(ValidationError, 'password is empty')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()

        return logic.removeUser(userId, 'password123')
            .then(() => {
                throw new Error('Expected removeUser to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    it('should fail if password is incorrect', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        return bcrypt.hash(password, 10)
            .then(hash => User.create({ name, email, username, password: hash }))
            .then(user => {
                return logic.removeUser(user._id.toString(), 'wrongPassword')
                    .then(() => {
                        throw new Error('Expected removeUser to fail')
                    })
                    .catch(error => {
                        expect(error).to.have.property('name', 'CredentialsError')
                    })
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
