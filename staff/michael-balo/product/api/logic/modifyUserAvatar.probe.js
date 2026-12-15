import { logic } from './index.js'
import mongoose from 'mongoose'

mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => {
        console.log('Connected to MongoDB with Mongoose')

        logic.modifyUserAvatar(
            '6b1af7f6d3a3623b35235644',
            'https://images-platform.99static.com//InTMvRlr2lcUOdMbGuigkCHuvdE=/169x1481:1199x2511/fit-in/500x500/99designs-contests-attachments/149/149198/attachment_149198144'
        )
            .then(() => {
                console.log('User avatar modified successfully')
            })
            .catch(error => {
                console.error('Error modifying avatar:', error.message)
            })
    })
