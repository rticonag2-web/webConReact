export default function Galeria() {
    const fotos = [
        {
            titulo: "Esferas Rojas",
            img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=80",
        },
        {
            titulo: "Luces de Temporada",
            img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=800&q=80",
        },
        {
            titulo: "Cajas de Regalo",
            img: "https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=800&q=80",
        },
        {
            titulo: "Pino Decorado",
            img: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=800&q=80",
        },
        {
            titulo: "Adornos en el Hogar",
            img: "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=800&q=80",
        },
        {
            titulo: "Ambiente Festivo",
            img: "https://images.unsplash.com/photo-1482517967837-2b3b491cd19a?auto=format&fit=crop&w=800&q=80",
        },
    ];

    return (
        <div>
            <h2>Galería Navideña</h2>
            <p>Grilla de imágenes con temática de Navidad.</p>

            <div className="row g-3 mt-2">
                {fotos.map((foto) => (
                    <div className="col-sm-6 col-md-4" key={foto.titulo}>
                        <div className="card h-100">
                            <img
                                src={foto.img}
                                className="card-img-top"
                                alt={foto.titulo}
                                style={{ height: "200px", objectFit: "cover" }}
                            />
                            <div className="card-body p-2 text-center">
                                <p className="card-text fw-semibold mb-0">{foto.titulo}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}