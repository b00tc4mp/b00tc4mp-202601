import { data } from "./data.js"
import errors, { ValidationError } from './errors.js'

function getUserIdFromToken(token) {
    const payload = JSON.parse(atob(token.split('.')[1]))

    const userId = payload.sub

    return userId
}

function rebuildError(body) {
    const ErrorClass = errors[body.error] || Error

    return new ErrorClass(body.message)
}

export const logic = {
    registerUser: function (name, email, username, password, passwordRepeat) {

        // TODO improve input validation: solucionado con trim()

        if (name.trim() === '') throw new ValidationError('name is empty')
        if (email.trim() === '') throw new ValidationError('email is empty')
        if (username.trim() === '') throw new ValidationError('username is empty')
        if (password.trim() === '') throw new ValidationError('password is empty')
        if (passwordRepeat.trim() === '') throw new ValidationError('passwordRepeat is empty')

        if (password !== passwordRepeat) throw new ValidationError('passwords do not match')

        //TODO llamar api para registrar usuario, utilizamos fetch para hacer la llamada a la api, y luego devolvemos una promesa

        return fetch('http://localhost:3000/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                email,
                username,
                password,
                passwordRepeat
            })
        })
            .catch(error => {
                throw new Error(error.message);
            })

            .then(response => {
                if (response.ok) return

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    loginUser: function (username, password) {

        if (username.trim() === '') throw new ValidationError('username is empty')
        if (password.trim() === '') throw new ValidationError('password is empty')

        return fetch('http://localhost:3000/users/authenticate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username,
                password
            })
        })

            .catch(error => {
                throw new Error(error.message);
            })

            .then(response => {
                if (response.ok) return response.json()
                    .then(body => data.setToken(body.token))

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    getLoggedInUserName: function () {
        const token = data.getToken()

        const payload = JSON.parse(atob(token.split('.')[1]))

        const userId = payload.sub

        return fetch(`http://localhost:3000/users/${userId}/username`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        })
            .catch(error => {
                throw new Error(error.message);
            })
            .then(response => {
                if (response.ok) return response.json()
                    .then(body => body.userName)

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    getLoggedInUserAvatar: function () {
        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/avatar`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        })
            .catch(error => {
                throw new Error(error.message);
            })
            .then(response => {
                if (response.ok) return response.json()
                    .then(body => body.avatar)

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    logoutUser: function () {
        data.removeToken()
    },

    isUserLoggedIn: function () {
        return !!data.getToken()
    },

    modifyUserName: function (name) {
        if (name.trim() === '') throw new ValidationError('name is empty')

        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/name`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name
            })
        })
            .catch(error => {
                throw new Error(error.message);
            })

            .then(response => {
                if (response.ok) return

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })

    },

    modifyUserEmail: function (email) {
        if (email.trim() === '') throw new ValidationError('email is empty')

        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/email`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email
            })
        })
            .catch(error => {
                throw new Error(error.message);
            })
            .then(response => {
                if (response.ok) return

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    modifyUserUsername: function (username) {
        if (username.trim() === '') throw new ValidationError('username is empty')

        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/username`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username
            })
        })
            .catch(error => {
                throw new Error(error.message);
            })
            .then(response => {
                if (response.ok) return

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    modifyUserPassword: function (password, newPassword, newPasswordRepeat) {
        if (newPassword !== newPasswordRepeat) throw new ValidationError('new passwords do not match')
        if (newPassword.trim() === '') throw new ValidationError('new password is empty')

        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/password`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                password,
                newPassword,
                newPasswordRepeat
            })
        })
            .catch(error => {
                throw new Error(error.message);
            })
            .then(response => {
                if (response.ok) return

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    modifyUserAvatar: function (avatar) {
        if (avatar.trim() === '') throw new ValidationError('avatar is empty')

        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/avatar`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                avatar
            })
        })
            .catch(error => {
                throw new Error(error.message);
            })
            .then(response => {
                if (response.ok) return

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    addMemo: function (subject, body) {
        if (subject.trim() === '') throw new ValidationError('subject is empty')
        if (body.trim() === '') throw new ValidationError('body is empty')

        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/memos`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                subject,
                body
            })
        })
            .catch(error => {
                throw new Error(error.message);
            })

            .then(response => {
                if (response.ok) return

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    getMemos: function () {
        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/memos`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        })
            .catch(error => {
                throw new Error(error.message);
            })

            .then(response => {
                if (response.ok) return response.json()
                    .then(body => body.memos)

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    getMemo: function (memoId) {
        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/memos/${memoId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        })
            .catch(error => {
                throw new Error(error.message);
            })

            .then(response => {
                if (response.ok) return response.json()
                    .then(body => body.memo)

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    modifyMemo: function (memoId, subject, body) {
        if (subject.trim() === '') throw new ValidationError('subject is empty')
        if (body.trim() === '') throw new ValidationError('body is empty')

        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/memos/${memoId}`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                subject,
                body
            })
        })
            .catch(error => {
                throw new Error(error.message);
            })
            .then(response => {
                if (response.ok) return

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    },

    removeMemo: function (memoId) {
        const token = data.getToken()
        const userId = getUserIdFromToken(token)

        return fetch(`http://localhost:3000/users/${userId}/memos/${memoId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        })
            .catch(error => {
                throw new Error(error.message);
            })
            .then(response => {
                if (response.ok) return

                return response.json()
                    .then(body => {
                        throw rebuildError(body)
                    })
            })
    }
}
