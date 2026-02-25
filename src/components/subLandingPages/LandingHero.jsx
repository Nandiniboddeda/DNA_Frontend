import "./LandingHero.css"

function LandingHero({pageName}){

    return(
        <header className="hero">
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="hero-grid" />
        <div className="hero-content">
          <h1>{pageName}</h1>
          <nav className="breadcrumb">
            <a href="/">Home</a>
            <span className="sep">›</span>
            <span className="cur">{pageName}</span>
          </nav>
        </div>
      </header>

    )
}


export default LandingHero