
import {createContext, useState } from "react";


type Dados = {
    nome:  string,
    rm: number
}

type DadosContextType = {
    dados: Dados,
    mudarDados: (novoNome:string, novoRM: number)=>void 
}

// eslint-disable-next-line react-refresh/only-export-components
export const DadosContext = createContext({} as DadosContextType)

export const DadosProvider = ({children}:{children: React.ReactNode}) => {

    const [dados, setdados] = useState<Dados> ({nome: '', rm:0})

    const mudarDados = (novoNome: string, novoRM: number) => {
        setdados({nome:novoNome, rm:novoRM})
    }

    return(
        <DadosContext.Provider value={{dados, mudarDados}}>
            {children}
        </DadosContext.Provider>
    )
}