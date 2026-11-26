interface Props{
    page:number
    totalPages:number
    onChange: (newPage:number)=>void
}

export default function Pagination({page,totalPages,onChange}:Props){
    return(
        <div className="flex items-center justify-center gap-4">
            <button
                onClick = {()=>onChange(page-1)}
                disabled = {page<=1}
                className="rounded bg-blue-600 px-3 py-1 text-white disabled:bg-gray-300">
                    Anterior
                </button>
                <span> Página {page} de {totalPages} </span>
                <button
                    onClick = {()=>onChange(page+1)}
                    disabled = {page>=totalPages}
                    className="rounded bg-blue-600 px-3 py-1 text-white disabled:bg-gray-300">
                    Siguiente
                </button>
        </div>
    )
}