import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User, Memo } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('getMemos', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
            .then(() => {
                return Memo.deleteMany({})
            })
    })

    it('should get all memos of an existing user', () => {
        const name = 'Michael Balo II'
        const email = 'michael.balo2@example.com'
        const username = 'michaelbaloII'
        const password = 'password123'

        const subject1 = 'Test Memo'
        const body1 = 'This is a test memo body'

        const subject2 = 'Second Test Memo'
        const body2 = 'This is my second memo'

        return User.create({ name, email, username, password })
            .then(user => Memo.create({ user: user._id, subject: subject1, body: body1 })
                .then(() => Memo.create({ user: user._id, subject: subject2, body: body2 }))
                .then(() => logic.getMemos(user._id.toString()))
                .then(memos => {
                    expect(memos).to.have.lengthOf(2)
                    expect(memos[0].subject).to.equal(subject1)
                    expect(memos[0].body).to.equal(body1)
                    expect(memos[1].subject).to.equal(subject2)
                    expect(memos[1].body).to.equal(body2)
                }))
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.getMemos(123)).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.getMemos('')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()

        return logic.getMemos(userId)
            .then(() => {
                throw new Error('Expected getMemos to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
