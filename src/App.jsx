import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  return (
    <>
    <main>
      <section className='seclogin'>
        <h1>Logo</h1>
        <p>login</p>
        <input type="text" placeholder='Digite seu usuário' />
        <p>senha</p>
        <input type="text" placeholder='Digite sua senha' />
        <button>Entrar</button>
      </section>

      <section className='secimagem'>
        imagem
      </section>
    </main>
    </>
  )
}

export default App
