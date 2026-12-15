import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.modifyMemo(
            '6b19bc0739caf7dbf8e2375d',
            '6b19bc213278f89d20825bbd',
            'Updated memo subject',
            'This is the updated memo content'
        )
            .then(() => {
                console.log('Memo modified successfully')
            })
            .catch(error => {
                console.error('Error modifying memo:', error.message)
            })
    })
