import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('modifyUserUsername', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
    })

    it('should modify the username of an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        const newUsername = 'newjohndoe'

        return User.create({ name, email, username, password })
            .then(user => logic.modifyUserUsername(user._id.toString(), newUsername)
                .then(() => User.findById(user._id)))
            .then(result => {
                expect(result).to.exist
                expect(result.username).to.equal(newUsername)
            })
    })

    it('should normalize the username to lowercase and trim it', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        return User.create({ name, email, username, password })
            .then(user => logic.modifyUserUsername(user._id.toString(), '  NewJohnDoe  ')
                .then(() => User.findById(user._id)))
            .then(result => {
                expect(result.username).to.equal('newjohndoe')
            })
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.modifyUserUsername(123, 'newUsername')).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.modifyUserUsername('', 'newUsername')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if username is not a string', () => {
        expect(() => logic.modifyUserUsername('someUserId', 123)).to.throw(ValidationError, 'username is not a string')
    })

    it('should fail if username is empty', () => {
        expect(() => logic.modifyUserUsername('someUserId', '')).to.throw(ValidationError, 'username is empty')
    })

    it('should fail if username format is invalid', () => {
        expect(() => logic.modifyUserUsername('someUserId', 'bad username')).to.throw(ValidationError, 'username format is invalid')
    })

    it('should fail if username is too short', () => {
        expect(() => logic.modifyUserUsername('someUserId', 'ab')).to.throw(ValidationError, 'username format is invalid')
    })

    it('should fail if username is too long', () => {
        expect(() => logic.modifyUserUsername('someUserId', 'a'.repeat(21))).to.throw(ValidationError, 'username format is invalid')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()

        return logic.modifyUserUsername(userId, 'newjohndoe')
            .then(() => {
                throw new Error('Expected modifyUserUsername to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    it('should fail if username already exists', () => {
        const password = 'password123'

        return User.create({ name: 'John Doe', email: 'john.doe@example.com', username: 'johndoe', password })
            .then(() => User.create({ name: 'Jane Doe', email: 'jane.doe@example.com', username: 'janedoe', password }))
            .then(user => logic.modifyUserUsername(user._id.toString(), 'johndoe'))
            .then(() => {
                throw new Error('Expected modifyUserUsername to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'DuplicityError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
