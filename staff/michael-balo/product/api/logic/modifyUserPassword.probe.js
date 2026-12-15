import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.modifyUserPassword(
            '6b1aededd4a24a3b2934d3f7',
            'password123',
            'newPassword123',
            'newPassword123'
        )
            .then(() => {
                console.log('User password modified successfully')
            })
            .catch(error => {
                console.error('Error modifying password:', error.message)
            })
    })