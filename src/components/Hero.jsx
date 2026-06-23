function Hero({ setShowReservation }) {
  return (
    <section id="home" className="hero">

      <div className="hero-content">

        <span className="hero-tag">
          Premium Coffee Experience
        </span>

        <h1>
          Coffee Crafted
          For Every Mood
        </h1>

        <p>
          Freshly brewed coffee, delicious food,
          and unforgettable cafe moments.
        </p>

        <div className="hero-buttons">

          <button
            className="primary-btn"
            onClick={() =>
              document
                .getElementById("menu")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            Explore Menu
          </button>

          <button
            className="secondary-btn"
            onClick={() =>
              setShowReservation(true)
            }
          >
            Reserve Table
          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;