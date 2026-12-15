import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.addMemo('6b19bc0739caf7dbf8e2375d', 'Testing Memo', 'This is my memo')
            .then(() => {
                console.log('Memo created successfully')
            })
            .catch(error => {
                console.error('Error creating memo:', error.message)
            })
    })