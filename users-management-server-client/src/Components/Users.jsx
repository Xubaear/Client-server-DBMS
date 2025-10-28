import React, { useState } from 'react';
import { use } from 'react';

const Users = ({userPromise}) => {
    const InitialUsers= use(userPromise)
  const [users, setUsers]= useState(InitialUsers)

const handleAddUser= (e)=>{
e.preventDefault()
const name= e.target.name.value
const email= e.target.email.value
console.log(name, email)

const newUser= {name, email}

fetch('http://localhost:7777/users', {
    method: 'POST',
    headers: {
        'content-type': 'application/json'
    },
    body: JSON.stringify(newUser)
})
.then(res=> res.json())
.then(data=>{
    console.log('after post', data)
    const newUsers= [...users, data]
    setUsers(newUsers)
})
}
    return (
        <div>
            <h3>Add a user</h3>
            <form onSubmit={handleAddUser}>
                <input name="name" type="text" /><br />
            <input type="email" name="email"  /><br />
            <button>Add User</button>
            </form>

            <div>
                {
                users.map(user=><p key={user.id}>
                    Name: {user.name} <br />
                    Email: {user.email}
                </p>)
            }
            </div>
        </div>
    );
};

export default Users;