import { useState } from "react";

export default function ContadorRegalos() {
    const [deseo, setDeseo] = useState("");
    const [lista, setLista] = useState(["Libro de aventuras", "Luces para el cuarto"]);

    const agregarDeseo = (e) => {
        e.preventDefault();
        const limpio = deseo.trim();
        if (!limpio) return;
        setLista([...lista, limpio]);
        setDeseo("");
    };

    const quitarDeseo = (indice) => {
        setLista(lista.filter((_, i) => i !== indice));
    };

    return (
        <div className="card p-3">
            <h5 className="card-title">Lista de Deseos Navideños</h5>
            <p className="card-text">
                Total de deseos guardados: <strong>{lista.length}</strong>
            </p>

            <form onSubmit={agregarDeseo} className="d-flex gap-2 mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Escribe un deseo o regalo..."
                    value={deseo}
                    onChange={(e) => setDeseo(e.target.value)}
                />
                <button type="submit" className="btn btn-success">
                    Agregar
                </button>
            </form>

            <ul className="list-group">
                {lista.map((item, index) => (
                    <li
                        key={`${item}-${index}`}
                        className="list-group-item d-flex justify-content-between align-items-center"
                    >
                        <span>{item}</span>
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => quitarDeseo(index)}
                        >
                            Quitar
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}