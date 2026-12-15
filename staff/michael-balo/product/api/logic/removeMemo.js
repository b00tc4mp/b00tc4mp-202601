import { User, Memo } from '../data/index.js'
import { ValidationError, DatabaseError, NotFoundError } from '../errors.js'

export const removeMemo = function (userId, memoId) {
    if (typeof userId !== 'string') throw new ValidationError('userId is not a string')
    const normalizedUserId = userId.trim()
    if (normalizedUserId === '') throw new ValidationError('userId is empty')

    if (typeof memoId !== 'string') throw new ValidationError('memoId is not a string')
    const normalizedMemoId = memoId.trim()
    if (normalizedMemoId === '') throw new ValidationError('memoId is empty')

    return User.findById(normalizedUserId)
        .catch(error => { throw new DatabaseError('Error finding user by ID', { cause: error }) })
        .then(user => {
            if (!user) throw new NotFoundError('user not found')

            return Memo.findOne({ _id: normalizedMemoId, user: normalizedUserId })
                .catch(error => { throw new DatabaseError('Error finding memo', { cause: error }) })
                .then(memo => {
                    if (!memo) throw new NotFoundError('memo not found')

                    return Memo.findByIdAndDelete(normalizedMemoId)
                        .catch(error => { throw new DatabaseError('Error deleting memo', { cause: error }) })
                        .then(() => { })
                })
        })
}