import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('modifyUserEmail', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
    })

    it('should modify the email of an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        const newEmail = 'newemail@example.com'

        return User.create({ name, email, username, password })
            .then(user => logic.modifyUserEmail(user._id.toString(), newEmail)
                .then(() => User.findById(user._id)))
            .then(result => {
                expect(result).to.exist
                expect(result.email).to.equal(newEmail)
            })
    })

    it('should normalize the email to lowercase and trim it', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        return User.create({ name, email, username, password })
            .then(user => logic.modifyUserEmail(user._id.toString(), '  NewEmail@Example.com  ')
                .then(() => User.findById(user._id)))
            .then(result => {
                expect(result.email).to.equal('newemail@example.com')
            })
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.modifyUserEmail(123, 'newemail@example.com')).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.modifyUserEmail('', 'newemail@example.com')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if email is not a string', () => {
        expect(() => logic.modifyUserEmail('someUserId', 123)).to.throw(ValidationError, 'email is not a string')
    })

    it('should fail if email is empty', () => {
        expect(() => logic.modifyUserEmail('someUserId', '')).to.throw(ValidationError, 'email is empty')
    })

    it('should fail if email format is invalid', () => {
        expect(() => logic.modifyUserEmail('someUserId', 'not-an-email')).to.throw(ValidationError, 'email format is invalid')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()

        return logic.modifyUserEmail(userId, 'newemail@example.com')
            .then(() => {
                throw new Error('Expected modifyUserEmail to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
