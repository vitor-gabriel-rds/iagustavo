import { useState } from 'react'
import { Link } from 'react-router-dom'; // 1. Adicione o import
import './Usuarios.css'
import logo from './assets/activesoft.png'

function Usuarios() {

  return (
    <>
    <main>
      <section className='seclogin'>
        <img src={logo} alt="logo" className='logo' />
        <div className='logins'>
          <p>Usuário</p>
          <input type="text" placeholder=' Digite seu usuário' />
          <p>E-mail</p>
          <input type="email" placeholder=' Digite seu e-mail' />
          <p>Senha</p>
          <input type="password" placeholder=' Digite sua senha' />
        </div>
        <button>Cadastre-se</button>
        <span>Já tem uma conta? <Link to="/">Entrar</Link></span>
      </section>

      <section className='secimagem'>
      
      </section>
    </main>
    </>
  )
}

export default Usuarios
