import {funcionalidades} from "../../data/funcionalidades";
import CardFuncionalidades from "./components/CardFuncionalidades";
import "./funcionalidades.css"

function Funcionalidade(){
    return (
        <section className="funcionalidade">
            <div className="container-funcionalidade">
                <div>
                    <h2>Por que escolher a EduTrack?</h2>
                    <p className="descrição-funcionalidade">Soluções Completas desenhadas para o escossistema de educação técnica profissionalizante </p>
                </div>

                <div className="grid-funcionalidades">
                    {funcionalidades.map((item) => (
                        <CardFuncionalidades
                        key={item.id}
                        icon={item.icon}
                        titulo={item.title}
                        descricao={item.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
export default Funcionalidade;