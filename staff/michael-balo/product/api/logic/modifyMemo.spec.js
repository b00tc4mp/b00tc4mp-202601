import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User, Memo } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('modifyMemo', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
            .then(() => {
                return Memo.deleteMany({})
            })
    })

    it('should modify a memo of an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        const subject = 'My first memo'
        const body = 'This is my first memo'

        const newSubject = 'Updated memo subject'
        const newBody = 'This is the updated memo content'

        return User.create({ name, email, username, password })
            .then(user => Memo.create({ user: user._id, subject, body })
                .then(memo => logic.modifyMemo(user._id.toString(), memo._id.toString(), newSubject, newBody)
                    .then(() => Memo.findById(memo._id))
                    .then(result => {
                        expect(result).to.exist
                        expect(result.subject).to.equal(newSubject)
                        expect(result.body).to.equal(newBody)
                        expect(result.user.toString()).to.equal(user._id.toString())
                    })))
    })

    it('should trim the subject and body before saving them', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        const subject = 'My first memo'
        const body = 'This is my first memo'

        return User.create({ name, email, username, password })
            .then(user => Memo.create({ user: user._id, subject, body })
                .then(memo => logic.modifyMemo(user._id.toString(), memo._id.toString(), '  Updated subject  ', '  Updated body  ')
                    .then(() => Memo.findById(memo._id))
                    .then(result => {
                        expect(result.subject).to.equal('Updated subject')
                        expect(result.body).to.equal('Updated body')
                    })))
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.modifyMemo(123, 'someMemoId', 'Subject', 'Body')).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.modifyMemo('', 'someMemoId', 'Subject', 'Body')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if memoId is not a string', () => {
        expect(() => logic.modifyMemo('someUserId', 123, 'Subject', 'Body')).to.throw(ValidationError, 'memoId is not a string')
    })

    it('should fail if memoId is empty', () => {
        expect(() => logic.modifyMemo('someUserId', '', 'Subject', 'Body')).to.throw(ValidationError, 'memoId is empty')
    })

    it('should fail if subject is not a string', () => {
        expect(() => logic.modifyMemo('someUserId', 'someMemoId', 123, 'Body')).to.throw(ValidationError, 'subject is not a string')
    })

    it('should fail if subject is empty', () => {
        expect(() => logic.modifyMemo('someUserId', 'someMemoId', '', 'Body')).to.throw(ValidationError, 'subject is empty')
    })

    it('should fail if body is not a string', () => {
        expect(() => logic.modifyMemo('someUserId', 'someMemoId', 'Subject', 123)).to.throw(ValidationError, 'body is not a string')
    })

    it('should fail if body is empty', () => {
        expect(() => logic.modifyMemo('someUserId', 'someMemoId', 'Subject', '')).to.throw(ValidationError, 'body is empty')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()
        const memoId = new mongoose.Types.ObjectId().toString()

        return logic.modifyMemo(userId, memoId, 'Subject', 'Body')
            .then(() => {
                throw new Error('Expected modifyMemo to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
