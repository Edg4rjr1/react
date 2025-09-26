import React from 'react'
import Button from '@mui/material/Button';
import { useState } from 'react';
import TextField from '@mui/material/TextField';
import './Login.css';


const Login = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState('')

  const valorInput=(e)=>{
    setUsername(e.target.value)
  }
  const valorInputSenha=(e)=>{
    setPassword(e.target.value)
  }

function teste(){
  console.log(password)
}

  return (
    <div className='container'>
        <form>
                <div>
              <TextField 
               variant="outlined"
               label="Email" 
               type="email" 
               value={username}
               onChange={valorInput}
               />
               
               </div>

               <div>
              <TextField variant="filled"
               label="Password"
               type="password"
               value={password}
               onChange={valorInputSenha}                
                 />
              </div>

               <div>
          <Button variant="outlined" onClick={teste} >
                  ENTRAR
              </Button>
          </div>

        </form>
      
    </div>
  )
}

export default Login
