import { useState } from 'react'
import { logic } from '../logic'
import { CredentialsError, NotFoundError, ValidationError } from '../errors'

export function LoginView({ onRegisterClicked, onUserLoggedIn }) {

    const [feedback, setFeedback] = useState('')

    const [level, setLevel] = useState('')

    const handleRegisterClick = event => {
        event.preventDefault()

        onRegisterClicked()
    }

    const handleLoginSubmit = event => {
        event.preventDefault()

        const username = event.target.username.value
        const password = event.target.password.value

        try {
            logic.loginUser(username, password)
                .then(() => {
                    event.target.reset()
                    onUserLoggedIn()
                })
                .catch((error) => {
                    setFeedback(error.message)

                    if (error instanceof ValidationError)
                        setLevel('warn')
                    else if (error instanceof NotFoundError)
                        setLevel('error')
                    else if (error instanceof CredentialsError)
                        setLevel('fatal')
                })
        } catch (error) {
            setFeedback(error.message)

            if (error instanceof ValidationError)
                setLevel('warn')
        }
    }

    return <div>
        <header className="flex flex-col items-center">
            <img className="logo" src="https://cdn.prod.website-files.com/624ac40503a527cf47af4192/659ba59520d886f0cb86d3ba_ai-logo-generator-4.png" /> <h1 className="title-app" style={{ display: "inline-block" }}>App</h1>
        </header>

        <h2 className="text-white">Login</h2>

        <form className="form" onSubmit={handleLoginSubmit}>
            <label className="label" htmlFor="username">Username</label>
            <input className="input" id="username" placeholder="Username" />

            <label className="label" htmlFor="password">Password</label>
            <input className="input" id="password" type='password' placeholder="Password" />

            <button className="btn mt-2 cursor-pointer" type="submit">Login</button>
        </form>

        <a className="link" href="" onClick={handleRegisterClick} >Register</a>

        {feedback && <p className={level === 'warn' ? 'text-[yellow]' : level === 'error' ? 'text-[orange]' : level === 'fatal' ? 'text-[red]' : ''}>{feedback}</p>}
    </div>
}