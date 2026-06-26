function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <p className="hero-tag">Barbearia premium</p>

        <h1>Agende seu horário de forma simples e rápida.</h1>

        <p className="hero-description">
          Escolha o serviço, veja os horários disponíveis e confirme seu
          atendimento em poucos cliques.
        </p>

        <div className="hero-actions">
          <button>Agendar horário</button>
          <a href="#servicos">Ver serviços</a>
        </div>
      </section>
    </main>
  )
}

export default Home