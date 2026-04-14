import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import logo from './assets/activesoft.png'

function App() {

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
      </section>

      <section className='secimagem'>
      
      </section>
    </main>
    </>
  )
}

export default App
