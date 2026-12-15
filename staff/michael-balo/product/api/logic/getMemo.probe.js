import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.getMemo('6b19b42cf82cb1d14b64d42b', '6b19b46613212ebc76e07be6')
            .then(memo => {
                console.log('Memo retrieved successfully')
                console.log(memo)
            })
            .catch(error => {
                console.error('Error getting memo:', error.message)
            })
    })
