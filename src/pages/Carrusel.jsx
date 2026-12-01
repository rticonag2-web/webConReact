export default function Carrusel() {
    const slides = [
        {
            titulo: "Árbol Navideño",
            texto: "Luces doradas y esferas para recibir las fiestas.",
            img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1000&q=80",
        },
        {
            titulo: "Noche de Paz y Luces",
            texto: "Decoración cálida en calles y hogares.",
            img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1000&q=80",
        },
        {
            titulo: "Regalos y Espíritu Festivo",
            texto: "Detalles pensados para compartir en familia.",
            img: "https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=1000&q=80",
        },
    ];

    return (
        <div>
            <h2>Carrusel Navideño</h2>
            <p>Desliza o usa los botones para recorrer las imágenes.</p>

            <div id="carruselNavidad" className="carousel slide mt-3" data-bs-ride="carousel">
                <div className="carousel-indicators">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.titulo}
                            type="button"
                            data-bs-target="#carruselNavidad"
                            data-bs-slide-to={index}
                            className={index === 0 ? "active" : ""}
                            aria-current={index === 0 ? "true" : undefined}
                            aria-label={`Slide ${index + 1}`}
                        />
                    ))}
                </div>

                <div className="carousel-inner rounded">
                    {slides.map((slide, index) => (
                        <div
                            key={slide.titulo}
                            className={`carousel-item ${index === 0 ? "active" : ""}`}
                        >
                            <img
                                src={slide.img}
                                className="d-block w-100"
                                alt={slide.titulo}
                                style={{ maxHeight: "420px", objectFit: "cover" }}
                            />
                            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                                <h5>{slide.titulo}</h5>
                                <p className="mb-0">{slide.texto}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#carruselNavidad"
                    data-bs-slide="prev"
                >
                    <span className="carousel-control-prev-icon" aria-hidden="true" />
                    <span className="visually-hidden">Anterior</span>
                </button>

                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#carruselNavidad"
                    data-bs-slide="next"
                >
                    <span className="carousel-control-next-icon" aria-hidden="true" />
                    <span className="visually-hidden">Siguiente</span>
                </button>
            </div>
        </div>
    );
}