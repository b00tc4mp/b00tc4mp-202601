import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('modifyUserAvatar', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
    })

    it('should modify the avatar of an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        const avatar = 'https://example.com/avatar.jpg'

        return User.create({ name, email, username, password })
            .then(user => logic.modifyUserAvatar(user._id.toString(), avatar)
                .then(() => User.findById(user._id)))
            .then(result => {
                expect(result).to.exist
                expect(result.avatar).to.equal(avatar)
            })
    })

    it('should trim the avatar before saving it', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        return User.create({ name, email, username, password })
            .then(user => logic.modifyUserAvatar(user._id.toString(), '  https://example.com/avatar.jpg  ')
                .then(() => User.findById(user._id)))
            .then(result => {
                expect(result.avatar).to.equal('https://example.com/avatar.jpg')
            })
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.modifyUserAvatar(123, 'https://example.com/avatar.jpg')).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.modifyUserAvatar('', 'https://example.com/avatar.jpg')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if avatar is not a string', () => {
        expect(() => logic.modifyUserAvatar('someUserId', 123)).to.throw(ValidationError, 'avatar is not a string')
    })

    it('should fail if avatar is empty', () => {
        expect(() => logic.modifyUserAvatar('someUserId', '')).to.throw(ValidationError, 'avatar is empty')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()

        return logic.modifyUserAvatar(userId, 'https://example.com/avatar.jpg')
            .then(() => {
                throw new Error('Expected modifyUserAvatar to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
