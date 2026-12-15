import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User, Memo } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('removeMemo', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
            .then(() => {
                return Memo.deleteMany({})
            })
    })

    it('should remove a memo of an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        const subject = 'My first memo'
        const body = 'This is my first memo'

        return User.create({ name, email, username, password })
            .then(user => Memo.create({ user: user._id, subject, body })
                .then(memo => logic.removeMemo(user._id.toString(), memo._id.toString())
                    .then(() => Memo.findById(memo._id))
                    .then(result => {
                        expect(result).to.equal(null)
                    })))
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.removeMemo(123, 'someMemoId')).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.removeMemo('', 'someMemoId')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if memoId is not a string', () => {
        expect(() => logic.removeMemo('someUserId', 123)).to.throw(ValidationError, 'memoId is not a string')
    })

    it('should fail if memoId is empty', () => {
        expect(() => logic.removeMemo('someUserId', '')).to.throw(ValidationError, 'memoId is empty')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()
        const memoId = new mongoose.Types.ObjectId().toString()

        return logic.removeMemo(userId, memoId)
            .then(() => {
                throw new Error('Expected removeMemo to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
