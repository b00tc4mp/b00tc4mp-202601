import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.getUserAvatar('6b185f2eb2b407ec71575871')
            .then(avatar => {
                console.log('User avatar retrieved successfully')
                console.log('User avatar:', avatar)
            })
            .catch(error => {
                console.error('Error getting user avatar:', error.message)
            })
    })