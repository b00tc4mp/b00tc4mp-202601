import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('getUserAvatar', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
    })

    it('should retrieve the avatar of an existing user', () => {
        const name = 'Michael Balo II'
        const email = 'michael.balo2@example.com'
        const username = 'michaelbaloII'
        const password = 'password123'
        const avatar = 'https://example.com/avatar.jpg'

        return User.create({ name, email, username, password, avatar })
            .then(user => logic.getUserAvatar(user._id.toString()))
            .then(userAvatar => {
                expect(userAvatar).to.equal(avatar)
            })
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.getUserAvatar(123)).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.getUserAvatar('')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()

        return logic.getUserAvatar(userId)
            .then(() => {
                throw new Error('Expected getUserAvatar to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })

})
