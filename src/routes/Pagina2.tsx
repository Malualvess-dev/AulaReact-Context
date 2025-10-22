import { useContext } from "react"
import { DadosContext } from "../context/DadosContext"

export default function Pagina2(){

    const {dados} = useContext(DadosContext)



    return(
        <div className="w-96 m-auto p-10 flex flex-col">
            <h1 className="text-center text-5xl font-bold mb-8">Página 2</h1>
            

            <p className="font-bold">Os dados atuais são: </p>
            <p>Nome:{dados.nome} </p>
            <p>RM: {dados.rm}</p>
        </div>
    )
}