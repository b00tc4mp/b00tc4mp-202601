import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('modifyUserName', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
    })

    it('should modify the name of an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        const newName = 'John Smith'

        return User.create({ name, email, username, password })
            .then(user => logic.modifyUserName(user._id.toString(), newName)
                .then(() => User.findById(user._id)))
            .then(result => {
                expect(result).to.exist
                expect(result.name).to.equal(newName)
            })
    })

    it('should trim the name before saving it', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        return User.create({ name, email, username, password })
            .then(user => logic.modifyUserName(user._id.toString(), '  John Smith  ')
                .then(() => User.findById(user._id)))
            .then(result => {
                expect(result.name).to.equal('John Smith')
            })
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.modifyUserName(123, 'New Name')).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.modifyUserName('', 'New Name')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if name is not a string', () => {
        expect(() => logic.modifyUserName('someUserId', 123)).to.throw(ValidationError, 'name is not a string')
    })

    it('should fail if name is empty', () => {
        expect(() => logic.modifyUserName('someUserId', '')).to.throw(ValidationError, 'name is empty')
    })

    it('should fail if name is too short', () => {
        expect(() => logic.modifyUserName('someUserId', 'Jo')).to.throw(ValidationError, 'name format is invalid')
    })

    it('should fail if name format is invalid', () => {
        expect(() => logic.modifyUserName('someUserId', 'J0hn')).to.throw(ValidationError, 'name format is invalid')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()

        return logic.modifyUserName(userId, 'New Name')
            .then(() => {
                throw new Error('Expected modifyUserName to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
