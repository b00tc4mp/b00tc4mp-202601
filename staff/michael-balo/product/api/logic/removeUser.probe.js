import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.removeUser('6b19bec91786cbcc8925d8ae', 'password123')
            .then(() => {
                console.log('User removed successfully')
            })
            .catch(error => {
                console.error('Error removing user:', error.message)
            })
    })