import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('getUserName', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
    })

    it('should get the name of an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        return User.create({ name, email, username, password })
            .then(user => logic.getUserName(user._id.toString()))
            .then(userName => {
                expect(userName).to.equal(name)
            })
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.getUserName(123)).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.getUserName('')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()

        return logic.getUserName(userId)
            .then(() => {
                throw new Error('Expected getUserName to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
