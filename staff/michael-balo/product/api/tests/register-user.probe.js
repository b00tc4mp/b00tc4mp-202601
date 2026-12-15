fetch('http://localhost:3000/users', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        name: 'Emilio',
        email: 'emilio@example.com',
        username: 'Emilito',
        password: 'Emilio111',
        passwordRepeat: 'Emilio111'
    })
})

.then (response => {
    // if (!response.ok) {
    //     throw new Error('Network response was not ok');
    // }
    console.log(response)
    return response.json();
})

.then(body => {
    console.log(body);
})

.catch(error => {
    console.error('There was a problem with the fetch operation:', error);
})