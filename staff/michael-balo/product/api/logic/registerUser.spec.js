import { expect } from 'chai'
import { logic } from './index.js'
import mongoose from 'mongoose'
import { User } from '../data/index.js'
import { ValidationError } from '../errors.js'

describe('registerUser', () => {
    before(() => {
        // Connect to the test database
        return mongoose.connect('mongodb://127.0.0.1:27017/test')
    })

    beforeEach(() => {
        // Clear the users collection before each test
        return User.deleteMany({})
    })

    it('should register a new user', () => {
        const name = 'Mike Balo'
        const email = 'mikebalo@example.com'
        const username = 'mikebalo'
        const password = 'Password123'
        const passwordRepeat = 'Password123'

        return logic.registerUser(name, email, username, password, passwordRepeat)
            .then(() => {
                // Add assertions here to verify the user was registered correctly
                return User.findOne({ email: email })
                    .then(user => {
                        expect(user).to.exist
                        expect(user.name).to.equal(name)
                        expect(user.username).to.equal(username)
                        expect(user.email).to.equal(email)
                    })
            })
    })

    it('should normalize the name, email and username before saving', () => {
        const name = '  Mike Balo  '
        const email = '  MikeBalo@Example.com  '
        const username = '  MikeBalo  '
        const password = 'Password123'
        const passwordRepeat = 'Password123'

        return logic.registerUser(name, email, username, password, passwordRepeat)
            .then(() => User.findOne({ email: 'mikebalo@example.com' }))
            .then(user => {
                expect(user).to.exist
                expect(user.name).to.equal('Mike Balo')
                expect(user.email).to.equal('mikebalo@example.com')
                expect(user.username).to.equal('mikebalo')
            })
    })

    it('should fail if name is not a string', () => {
        expect(() => logic.registerUser(123, 'mikebalo@example.com', 'mikebalo', 'Password123', 'Password123')).to.throw(ValidationError, 'name is not a string')
    })

    it('should fail if name is empty', () => {
        expect(() => logic.registerUser('', 'mikebalo@example.com', 'mikebalo', 'Password123', 'Password123')).to.throw(ValidationError, 'name is empty')
    })

    it('should fail if name format is invalid', () => {
        expect(() => logic.registerUser('M', 'mikebalo@example.com', 'mikebalo', 'Password123', 'Password123')).to.throw(ValidationError, 'name format is invalid')
    })

    it('should fail if email is not a string', () => {
        expect(() => logic.registerUser('Mike Balo', 123, 'mikebalo', 'Password123', 'Password123')).to.throw(ValidationError, 'email is not a string')
    })

    it('should fail if email is empty', () => {
        expect(() => logic.registerUser('Mike Balo', '', 'mikebalo', 'Password123', 'Password123')).to.throw(ValidationError, 'email is empty')
    })

    it('should fail if email format is invalid', () => {
        expect(() => logic.registerUser('Mike Balo', 'not-an-email', 'mikebalo', 'Password123', 'Password123')).to.throw(ValidationError, 'email format is invalid')
    })

    it('should fail if username is not a string', () => {
        expect(() => logic.registerUser('Mike Balo', 'mikebalo@example.com', 123, 'Password123', 'Password123')).to.throw(ValidationError, 'username is not a string')
    })

    it('should fail if username is empty', () => {
        expect(() => logic.registerUser('Mike Balo', 'mikebalo@example.com', '', 'Password123', 'Password123')).to.throw(ValidationError, 'username is empty')
    })

    it('should fail if username format is invalid', () => {
        expect(() => logic.registerUser('Mike Balo', 'mikebalo@example.com', 'ab', 'Password123', 'Password123')).to.throw(ValidationError, 'username format is invalid')
    })

    it('should fail if password is not a string', () => {
        expect(() => logic.registerUser('Mike Balo', 'mikebalo@example.com', 'mikebalo', 123, 'Password123')).to.throw(ValidationError, 'password is not a string')
    })

    it('should fail if password is empty', () => {
        expect(() => logic.registerUser('Mike Balo', 'mikebalo@example.com', 'mikebalo', '', 'Password123')).to.throw(ValidationError, 'password is empty')
    })

    it('should fail if password is too long', () => {
        const longPassword = 'A1a' + 'a'.repeat(70)
        expect(() => logic.registerUser('Mike Balo', 'mikebalo@example.com', 'mikebalo', longPassword, longPassword)).to.throw(ValidationError, 'password is too long')
    })

    it('should fail if password format is invalid', () => {
        expect(() => logic.registerUser('Mike Balo', 'mikebalo@example.com', 'mikebalo', 'alllowercase1', 'alllowercase1')).to.throw(ValidationError, 'password format is invalid')
    })

    it('should fail if passwordRepeat is not a string', () => {
        expect(() => logic.registerUser('Mike Balo', 'mikebalo@example.com', 'mikebalo', 'Password123', 123)).to.throw(ValidationError, 'passwordRepeat is not a string')
    })

    it('should fail if passwordRepeat is empty', () => {
        expect(() => logic.registerUser('Mike Balo', 'mikebalo@example.com', 'mikebalo', 'Password123', '')).to.throw(ValidationError, 'passwordRepeat is empty')
    })

    it('should fail if passwords do not match', () => {
        expect(() => logic.registerUser('Mike Balo', 'mikebalo@example.com', 'mikebalo', 'Password123', 'Different123')).to.throw(ValidationError, 'passwords do not match')
    })

    it('should fail if email already exists', () => {
        const name = 'Mike Balo'
        const email = 'mikebalo@example.com'
        const username = 'mikebalo'
        const password = 'Password123'
        const passwordRepeat = 'Password123'

        return logic.registerUser(name, email, username, password, passwordRepeat)
            .then(() => {
                return logic.registerUser('Another User', email, 'anotheruser', password, passwordRepeat)
                    .then(() => {
                        throw new Error('Expected registerUser to fail')
                    })
                    .catch(error => {
                        expect(error).to.have.property('name', 'DuplicityError')
                    })
            })
    })

    it('should fail if username already exists', () => {
        const name = 'Mike Balo'
        const email = 'mikebalo@example.com'
        const username = 'mikebalo'
        const password = 'Password123'
        const passwordRepeat = 'Password123'

        return logic.registerUser(name, email, username, password, passwordRepeat)
            .then(() => {
                return logic.registerUser('Another User', 'another@example.com', username, password, passwordRepeat)
                    .then(() => {
                        throw new Error('Expected registerUser to fail')
                    })
                    .catch(error => {
                        expect(error).to.have.property('name', 'DuplicityError')
                    })
            })
    })

    after(() => {
        return mongoose.disconnect()
    })
})
