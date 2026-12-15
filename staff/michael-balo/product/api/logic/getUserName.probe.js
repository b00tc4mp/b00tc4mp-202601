import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.getUserName('6b1851e829c06ed03fc15137')
            .then((name) => {
                console.log('Logged in user name:', name)
            })
            .catch(error => {
                console.error('Error getting logged in user name:', error.message)
            })
    })