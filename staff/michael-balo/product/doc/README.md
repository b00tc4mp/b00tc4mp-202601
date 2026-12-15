# Memo App

## Intro

Bla bla

![memo](https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZW5lYjRvOTh5dmZkcTBqaWh3Y2lzbHllamNteWFjZHd3MTlud213bCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/AmcvdfW5Ubzux1yoy9/giphy.gif)

## Functional Description

**Uses cases**

- Register User
- Authenticate User
- Modify User Name
- Modify User Username
- Modify User Email
- Modify User Password
- Remove User
- Add Memo
- Modify Memo
- Delete Memo

## Tecnical Description

**Architecture**

```
[App] -> [API]
```

**Data Model**

*User*
- id (string, unique)
- name (string, follows regex)
- email (string, unique, follows regex)
- username (string, unique, follows regex)
- password (string, follows regex)

*Memo*
- id (string, unique)
- subject (string)
- body (string)
- user (User.id)

**Technologies**

*App*
- React
- React Router
- Vite
- Tailwind

*API*
- Node
- Express
- Mongoose
- Bcrypt
- JSONwebtoken
- Mocha/Chai

