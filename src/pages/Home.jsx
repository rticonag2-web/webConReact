import TarjetaNavidad from "../components/TarjetaNavidad";

export default function Home() {
    return (
        <div>
            <h2>¡Bienvenidos a la Navidad!</h2>
            <p>Celebra las fiestas, explora las secciones y disfruta del espíritu navideño.</p>

            <div className="row g-3 mt-2">
                <div className="col-md-6">
                    <TarjetaNavidad
                        etiqueta="Tradición"
                        titulo="Árbol y Luces"
                        texto="Ilumina el hogar con adornos, esferas y luces cálidas en familia."
                    />
                </div>
                <div className="col-md-6">
                    <TarjetaNavidad
                        etiqueta="Celebración"
                        titulo="Cena y Villancicos"
                        texto="Comparte buenos deseos, música navideña y momentos especiales."
                    />
                </div>
            </div>
        </div>
    );
}