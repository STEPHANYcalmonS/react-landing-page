interface ItemEquipeProps {
nome: string;
cargo: string;
descricao: string;
Cor: string;
sigla: string;
}

function ItemEquipe ({ sigla, nome, cargo, descricao, Cor }: ItemEquipeProps) {
    return (
        <article className="card-equipe">
            <div className={`vatar-equipe ${Cor}`}>{sigla}</div>

            <h3> {nome}</h3>
            <span> {cargo}</span>
            <p>{descricao}</p>
        </article>
    )
}
export default ItemEquipe;