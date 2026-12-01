import ContadorRegalos from "../components/ContadorRegalos";

export default function Interactivo() {
    return (
        <div>
            <h2>Sección Interactiva</h2>
            <p>Agrega o elimina elementos en tiempo real usando estados de React.</p>
            <ContadorRegalos />
        </div>
    );
}