import { Link } from "react-router-dom";

export default function Menu(){
    return(
        <nav className="p-4 mb-4 bg-cyan-600 text-white font-bold">
            <ul className="flex justify-center gap-8">
                <Link className="py-2 px-4 hover:bg-cyan-300 rounded-md" to = {'/'}>Página 1</Link>
                <Link className="py-2 px-4 hover:bg-cyan-300 rounded-md" to = {'/pagina2'}>Página 2</Link>
            </ul>
        </nav>
    )
}