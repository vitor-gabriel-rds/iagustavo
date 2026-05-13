import { useState } from 'react'
import { Link } from 'react-router-dom';
import './Login.css'
import logo from './assets/activesoft.png'

function Login() {

  return (
    <>
    <main>
      <section className='seclogin'>
        <img src={logo} alt="logo" className='logo' />
        <div className='logins'>
          <p>Login</p>
          <input type="text" placeholder=' Digite seu usuário' />
          <p>Senha</p>
          <input type="password" placeholder=' Digite sua senha' />
        </div>
        <button>Entrar</button>
        <span>Não tem uma conta? <Link to="/usuario">Cadastre-se</Link></span>
      </section>

      <section className='secimagem'>
      
      </section>
    </main>
    </>
  )
}

export default Login