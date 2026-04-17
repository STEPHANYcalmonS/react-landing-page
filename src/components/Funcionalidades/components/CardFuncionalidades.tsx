interface CardFuncionalidadesProps {
    icon: string;
    titulo: string;
    descricao: string;
}
export default function CardFuncionalidades({icon, titulo, descricao}) {
    return (
        <article className="card-funcionalidade">
            <span className="icone-funcionalidade"> {icon}</span>
            <h3>{titulo}</h3>
            <p>{descricao}</p>
        </article>
    )
}