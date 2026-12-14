
import { useState } from 'react'

export default function App() {
  const [tipo, setTipo] = useState('aluno')

  return (
    <main className="container">
      <header className="header">
        <h1>MOVI<span>FIT</span></h1>
        <p>Fitness, saúde e bem-estar.</p>
      </header>

      <section className="hero">
        <span className="tag">SEU MOVIMENTO COMEÇA AQUI</span>
        <h2>Encontre o profissional ideal para seus objetivos.</h2>
        <p>
          Conectamos alunos a profissionais de fitness, saúde e bem-estar.
        </p>

        <div className="actions">
          <button onClick={() => setTipo('aluno')}>
            Sou aluno
          </button>
          <button className="secondary" onClick={() => setTipo('profissional')}>
            Sou profissional
          </button>
        </div>

        <p className="selection">
          {tipo === 'aluno'
            ? 'Você está acessando como aluno.'
            : 'Você está acessando como profissional.'}
        </p>
      </section>

      <footer>
        © 2026 MOVIFIT. Todos os direitos reservados.
      </footer>
    </main>
  )
}
