import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { User } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('authenticateUser', () => {
    before(() => {
        // Connect to the test database
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        // Clear the users collection before each test
        return User.deleteMany({})
    })

    it('should authenticate an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'Password123'

        return bcrypt.hash(password, 10)
            .then(hash => User.create({ name, email, username, password: hash }))
            .then(() => logic.authenticateUser(username, password))
            .then(userId => {
                expect(userId).to.exist
                expect(userId).to.be.a('string')
            })
    })

    it('should normalize the username to lowercase and trim it', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'Password123'

        return bcrypt.hash(password, 10)
            .then(hash => User.create({ name, email, username, password: hash }))
            .then(() => logic.authenticateUser('  JohnDoe  ', password))
            .then(userId => {
                expect(userId).to.exist
            })
    })

    it('should fail if username is not a string', () => {
        expect(() => logic.authenticateUser(123, 'Password123')).to.throw(ValidationError, 'username is not a string')
    })

    it('should fail if username is empty', () => {
        expect(() => logic.authenticateUser('', 'Password123')).to.throw(ValidationError, 'username is empty')
    })

    it('should fail if username format is invalid', () => {
        expect(() => logic.authenticateUser('ab', 'Password123')).to.throw(ValidationError, 'username format is invalid')
    })

    it('should fail if password is not a string', () => {
        expect(() => logic.authenticateUser('johndoe', 123)).to.throw(ValidationError, 'password is not a string')
    })

    it('should fail if password is empty', () => {
        expect(() => logic.authenticateUser('johndoe', '')).to.throw(ValidationError, 'password is empty')
    })

    it('should fail if password is too long', () => {
        const longPassword = 'A1a' + 'a'.repeat(70)
        expect(() => logic.authenticateUser('johndoe', longPassword)).to.throw(ValidationError, 'password is too long')
    })

    it('should fail if password format is invalid', () => {
        expect(() => logic.authenticateUser('johndoe', 'alllowercase1')).to.throw(ValidationError, 'password format is invalid')
    })

    it('should fail if user does not exist', () => {
        return logic.authenticateUser('nonexistent', 'Password123')
            .then(() => {
                throw new Error('Expected authentication to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    it('should fail if password is incorrect', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'Password123'

        return bcrypt.hash(password, 10)
            .then(hash => User.create({ name, email, username, password: hash }))
            .then(() => logic.authenticateUser(username, 'Wrongpassword123'))
            .then(() => {
                throw new Error('Expected authentication to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'CredentialsError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
