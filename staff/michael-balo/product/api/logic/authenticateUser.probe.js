import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.authenticateUser('mikebalo', '111222333')
            .then((userId) => {
                console.log('User authenticated successfully', userId)
            })
            .catch(error => {
                console.error('Error authenticating user:', error.message)
            })
    })