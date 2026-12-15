import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { User } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('modifyUserPassword', () => {
    before(() => {
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        return User.deleteMany({})
    })

    it('should modify the password of an existing user', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        const newPassword = 'newPassword123'
        const newPasswordRepeat = 'newPassword123'

        return bcrypt.hash(password, 10)
            .then(hash => User.create({ name, email, username, password: hash }))
            .then(user => {
                return logic.modifyUserPassword(user._id.toString(), password, newPassword, newPasswordRepeat)
                    .then(() => User.findById(user._id))
                    .then(updatedUser => bcrypt.compare(newPassword, updatedUser.password))
                    .then(match => {
                        expect(match).to.equal(true)
                    })
            })
    })

    it('should fail if userId is not a string', () => {
        expect(() => logic.modifyUserPassword(123, 'password123', 'newPassword123', 'newPassword123')).to.throw(ValidationError, 'userId is not a string')
    })

    it('should fail if userId is empty', () => {
        expect(() => logic.modifyUserPassword('', 'password123', 'newPassword123', 'newPassword123')).to.throw(ValidationError, 'userId is empty')
    })

    it('should fail if password is not a string', () => {
        expect(() => logic.modifyUserPassword('someUserId', 123, 'newPassword123', 'newPassword123')).to.throw(ValidationError, 'password is not a string')
    })

    it('should fail if password is empty', () => {
        expect(() => logic.modifyUserPassword('someUserId', '', 'newPassword123', 'newPassword123')).to.throw(ValidationError, 'password is empty')
    })

    it('should fail if newPassword is not a string', () => {
        expect(() => logic.modifyUserPassword('someUserId', 'password123', 123, 'newPassword123')).to.throw(ValidationError, 'new password is not a string')
    })

    it('should fail if newPassword is empty', () => {
        expect(() => logic.modifyUserPassword('someUserId', 'password123', '', 'newPassword123')).to.throw(ValidationError, 'new password is empty')
    })

    it('should fail if newPassword is too long', () => {
        const longPassword = 'A1a' + 'a'.repeat(70)
        expect(() => logic.modifyUserPassword('someUserId', 'password123', longPassword, longPassword)).to.throw(ValidationError, 'new password is too long')
    })

    it('should fail if newPassword format is invalid', () => {
        expect(() => logic.modifyUserPassword('someUserId', 'password123', 'weakpassword', 'weakpassword')).to.throw(ValidationError, 'new password format is invalid')
    })

    it('should fail if newPasswordRepeat is not a string', () => {
        expect(() => logic.modifyUserPassword('someUserId', 'password123', 'newPassword123', 123)).to.throw(ValidationError, 'new password repeat is not a string')
    })

    it('should fail if newPasswordRepeat is empty', () => {
        expect(() => logic.modifyUserPassword('someUserId', 'password123', 'newPassword123', '')).to.throw(ValidationError, 'new password repeat is empty')
    })

    it('should fail if new passwords do not match', () => {
        expect(() => logic.modifyUserPassword('someUserId', 'password123', 'newPassword123', 'differentPassword')).to.throw(ValidationError, 'new passwords do not match')
    })

    it('should fail if user does not exist', () => {
        const userId = new mongoose.Types.ObjectId().toString()

        return logic.modifyUserPassword(userId, 'password123', 'newPassword123', 'newPassword123')
            .then(() => {
                throw new Error('Expected modifyUserPassword to fail')
            })
            .catch(error => {
                expect(error).to.have.property('name', 'NotFoundError')
            })
    })

    it('should fail if current password is incorrect', () => {
        const name = 'John Doe'
        const email = 'john.doe@example.com'
        const username = 'johndoe'
        const password = 'password123'

        return bcrypt.hash(password, 10)
            .then(hash => User.create({ name, email, username, password: hash }))
            .then(user => {
                return logic.modifyUserPassword(user._id.toString(), 'wrongPassword', 'newPassword123', 'newPassword123')
                    .then(() => {
                        throw new Error('Expected modifyUserPassword to fail')
                    })
                    .catch(error => {
                        expect(error).to.have.property('name', 'CredentialsError')
                    })
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
