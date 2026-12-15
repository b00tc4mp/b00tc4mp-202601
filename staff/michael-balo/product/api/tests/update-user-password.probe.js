fetch('http://localhost:3000/users/6b0ec724de4d4bb0c0c85987/password', {
    method: 'PATCH',
    headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2YjBlYzcyNGRlNGQ0YmIwYzBjODU5ODciLCJpYXQiOjE3OTYxMzE0OTUsImV4cCI6MTc5NjEzNTA5NX0.2eW7j-rhS_G7zKmjKRj1WQvBiM_tMOuiKBdSLte1bTI'
    },
    body: JSON.stringify({
        password: 'Rafa222',
        newPassword: 'Rafa333',
        newPasswordRepeat: 'Rafa333'
    })
})
    .then(response => {
        // if (!response.ok) {
        //     throw new Error('Error user');
        // }
        return response.json();
    })
    .then(body => {
        console.log('User password updated successfully:', body);
    })
    .catch(error => {
        console.error('Error:', error);
    })