import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.modifyUserEmail(
            '6b1af7f6d3a3623b35235644',
            'newemail@example.com'
        )
            .then(() => {
                console.log('User email modified successfully')
            })
            .catch(error => {
                console.error('Error modifying email:', error.message)
            })
    })
