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
        <div className="w-96 m-auto p-10 flex flex-col">
            <h1 className="text-center text-5xl font-bold mb-8">Página 1</h1>

            <p className="font-bold">Os dados atuais são: </p>
            <p>Nome:{dados.nome} </p>
            <p>RM: {dados.rm}</p>

            <h2 className="m-4 text-center text-3xl font-bold">Cadastrar</h2>

            <form onSubmit={handleSubmit}>

                <input className="w-full p-2 border-2 border-gray-400 rounded-md" type="text" placeholder="Nome" name="nome" onChange={handleChange} />
                <input className="w-full p-2 border-2 border-gray-400 rounded-md" type="text" placeholder="RM" name="rm" onChange={handleChange} />
                <button className="bg-cyan-600 text-white font-bold py-2 px-4 rounded-md" type="submit">Mudar Dados</button>

            </form>
        </div>
    )
}