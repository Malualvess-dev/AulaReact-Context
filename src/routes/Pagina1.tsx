import React, { useContext, useState } from "react"
import { DadosContext } from "../context/DadosContext"

export default function Pagina1(){

    const {dados,mudarDados} = useContext(DadosContext)

    const [novoAluno, setnovoAluno] = useState({
        nome: '',
        rm:0
    })

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        const{name, value} = e.target
        setnovoAluno({...novoAluno, [name]: value})
    }

    const handleSubmit = (e:React.FormEvent) =>{
        e.preventDefault()
        mudarDados(novoAluno.nome, novoAluno.rm)
    }


    return(
        <div>
            <h1>Página 1</h1>

            <p>Os dados atuais são: </p>
            <p>Nome:{dados.nome} </p>
            <p>RM: {dados.rm}</p>

            <h2>Cadastrar</h2>

            <form onSubmit={handleSubmit}>

                <input type="text" placeholder="Nome" name="nome" onChange={handleChange} />
                <input type="text" placeholder="RM" name="rm" onChange={handleChange} />
                <button type="submit">Mudar Dados</button>

            </form>
        </div>
    )
}