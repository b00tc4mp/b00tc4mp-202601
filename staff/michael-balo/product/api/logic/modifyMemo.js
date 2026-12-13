import { User, Memo } from '../data/index.js'
import { ValidationError, DatabaseError, NotFoundError } from '../errors.js'

export const modifyMemo = function (userId, memoId, subject, body) {
    if (typeof userId !== 'string') throw new ValidationError('userId is not a string')
    const normalizedUserId = userId.trim()
    if (normalizedUserId === '') throw new ValidationError('userId is empty')

    if (typeof memoId !== 'string') throw new ValidationError('memoId is not a string')
    const normalizedMemoId = memoId.trim()
    if (normalizedMemoId === '') throw new ValidationError('memoId is empty')

    if (typeof subject !== 'string') throw new ValidationError('subject is not a string')
    const normalizedSubject = subject.trim()
    if (normalizedSubject === '') throw new ValidationError('subject is empty')

    if (typeof body !== 'string') throw new ValidationError('body is not a string')
    const normalizedBody = body.trim()
    if (normalizedBody === '') throw new ValidationError('body is empty')

    return User.findById(normalizedUserId)
        .catch(error => { throw new DatabaseError('Error finding user by ID', { cause: error }) })
        .then(user => {
            if (!user) throw new NotFoundError('user not found')

            return Memo.findOne({ _id: normalizedMemoId, user: normalizedUserId })
                .catch(error => { throw new DatabaseError('Error finding memo', { cause: error }) })
                .then(memo => {
                    if (!memo) throw new NotFoundError('memo not found')

                    return Memo.findByIdAndUpdate(normalizedMemoId, { subject: normalizedSubject, body: normalizedBody })
                        .catch(error => { throw new DatabaseError('Error updating memo', { cause: error }) })
                        .then(() => { })
                })
        })
}