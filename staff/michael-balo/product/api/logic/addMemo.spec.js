import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User, Memo } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('addMemo', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
            .then(() => {
                return Memo.deleteMany({})
            })
    })

    it('should add a memo for an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = '1234'
        const subject = 'My first memo'
        const body = 'This is the content of my first memo'

        return User.create({ name, email, username, password })
            .then(user => {
                return logic.addMemo(user._id.toString(), subject, body)
                    .then(() => {
                        return Memo.findOne({ user: user._id })
                            .then(memo => {
                                expect(memo).to.exist
                                expect(memo.subject).to.equal(subject)
                                expect(memo.body).to.equal(body)
                                expect(memo.user.toString()).to.equal(user._id.toString())
                            })
                    })
            })
    })

    it('should trim the subject and body before saving them', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = '1234'

        return User.create({ name, email, username, password })
            .then(user => {
                return logic.addMemo(user._id.toString(), '  My first memo  ', '  This is the content  ')
                    .then(() => Memo.findOne({ user: user._id }))
                    .then(memo => {
                        expect(memo.subject).to.equal('My first memo')
                        expect(memo.body).to.equal('This is the content')
                    })
            })
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.addMemo(123, 'My first memo', 'Memo content')).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.addMemo('', 'My first memo', 'Memo content')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if subject is not a string', () => {
        expect(() => logic.addMemo('123456789', 123, 'Memo content')).to.throw(ValidationError, 'subject is not a string')
    })

    it('should fail if subject is empty', () => {
        expect(() => logic.addMemo('123456789', '', 'Memo content')).to.throw(ValidationError, 'subject is empty')
    })

    it('should fail if body is not a string', () => {
        expect(() => logic.addMemo('123456789', 'My first memo', 123)).to.throw(ValidationError, 'body is not a string')
    })

    it('should fail if body is empty', () => {
        expect(() => logic.addMemo('123456789', 'My first memo', '')).to.throw(ValidationError, 'body is empty')
    })

    after(() => {
        return mongoose.disconnect()
    })
})
