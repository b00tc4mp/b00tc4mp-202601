import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User, Memo } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('getMemo', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
            .then(() => {
                return Memo.deleteMany({})
            })
    })

    it('should get a memo of an existing user', () => {
        const name = 'Michael Balo II'
        const email = 'michael.balo2@example.com'
        const username = 'michaelbaloII'
        const password = 'password123'

        const subject = 'Testing Memo'
        const body = 'This is my memo'

        return User.create({ name, email, username, password })
            .then(user => Memo.create({ user: user._id, subject, body })
                .then(memo => logic.getMemo(user._id.toString(), memo._id.toString())
                    .then(result => {   
                        expect(result).to.exist
                        expect(result.subject).to.equal(subject)
                        expect(result.body).to.equal(body)
                        expect(result.user.toString()).to.equal(user._id.toString())
                    })))
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.getMemo(123, 'someMemoId')).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.getMemo('', 'someMemoId')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if memoId is not a string', () => {
        expect(() => logic.getMemo('someUserId', 123)).to.throw(ValidationError, 'memoId is not a string')
    })

    it('should fail if memoId is empty', () => {
        expect(() => logic.getMemo('someUserId', '')).to.throw(ValidationError, 'memoId is empty')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()
        const memoId = new mongoose.Types.ObjectId().toString()

        return logic.getMemo(userId, memoId)
            .then(() => {
                throw new Error('Expected getMemo to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
