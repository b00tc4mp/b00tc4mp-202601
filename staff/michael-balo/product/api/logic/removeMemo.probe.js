import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.removeMemo('6b19ba7b69f5ffefdf55d63b', '6b19ba97c647a910681ac2e5')
            .then(() => {
                console.log('Memo removed successfully')
            })
            .catch(error => {
                console.error('Error removing memo:', error.message)
            })
    })
