import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.registerUser('Michael Balo II', 'michael.balo2@example.com', 'michaelbaloII', 'password123', 'password123')
            .then(() => {
                console.log('User registered successfully')
            })
            .catch(error => {
                console.error('Error registering user:', error.message)
            })
    })