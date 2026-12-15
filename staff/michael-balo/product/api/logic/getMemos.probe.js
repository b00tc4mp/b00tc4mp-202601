import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.getMemos('6b196a0d3bf6e03b66867ad0')
            .then(memos => {
                console.log('Memos retrieved successfully')
                console.log('Memos:', memos)
            })
            .catch(error => {
                console.error('Error getting memos:', error.message)
            })
    })