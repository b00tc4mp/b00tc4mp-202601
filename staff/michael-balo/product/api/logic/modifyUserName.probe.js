import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.modifyUserName(
            '6b1af441368894c478515aa9',
            'New John Doe'
        )
            .then(() => {
                console.log('User name modified successfully')
            })
            .catch(error => {
                console.error('Error modifying user name:', error.message)
            })
    })
