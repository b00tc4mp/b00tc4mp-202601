import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.modifyUserUsername('6b19c08b847a198fa9d73c6c', 'Michael_Updated')
            .then(() => {
                console.log('User username modified successfully')
            })
            .catch(error => {
                console.error('Error modifying user username:', error.message)
            })
    })