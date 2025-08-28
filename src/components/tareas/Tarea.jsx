import { useEffect, useState } from "react";

function Tarea({ tarea, editando, borrarEnTablero }) {
    const [porcentaje, setPorcentaje] = useState(0);

    const borrarTarea = (e) => {
        e.preventDefault();
        borrarEnTablero(tarea.id);
    };

    useEffect(() => {
        if (tarea.progreso === "En proceso") setPorcentaje(50);
        else if (tarea.progreso === "Completado") setPorcentaje(100);
    }, []);

    return (
        <>
            <button
                className="hover:bg-dark-principal/25 dark:hover:bg-light-principal/25 boton-eliminar absolute cursor-pointer size-7 rounded-full right-2 top-2"
                onClick={borrarTarea}
            >
                <i className="fa fa-trash"></i>
            </button>
            <div className="flex items-center font-medium">
                <i className="fa fa-book text-5xl px-2"></i>
                <p id={"tarea-titulo" + tarea.id} onClick={editando}>
                    {tarea.titulo}
                </p>
            </div>
            <p
                className="tarea-contenido font-light mt-2"
                id={"tarea-contenido-" + tarea.id}
                onClick={editando}
            >
                {tarea.contenido}
            </p>
            <span
                className={`mt-1 font-light ${
                    tarea.fechaVencimiento &&
                    new Date().getTime() > tarea.fechaVencimiento
                        ? "vencida"
                        : ""
                }`}
                id={"tarea-fecha-" + tarea.id}
                onClick={editando}
            >
                {tarea.fechaVencimiento.toLocaleDateString()}
            </span>
            <div className="flex mt-1">
                <span
                    className="tarea-progreso font-light"
                    id={"tarea-progreso-" + tarea.id}
                    onClick={editando}
                >
                    {tarea.progreso}
                </span>
                <div className="relative ml-2">
                    <svg width="30" height="30">
                        <circle
                            stroke="gray"
                            strokeWidth="2"
                            fill="transparent"
                            r="12"
                            cx="15"
                            cy="15"
                        />
                        <circle
                            stroke="blue"
                            strokeWidth="2"
                            strokeDasharray="75.4"
                            strokeDashoffset={75.4 - (75.4 * porcentaje) / 100}
                            transform="rotate(-90, 15, 15)"
                            fill="transparent"
                            r="12"
                            cx="15"
                            cy="15"
                        />
                    </svg>
                    <span className="absolute text-tiny font-light top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">{`${porcentaje}%`}</span>
                </div>
            </div>
        </>
    );
}

export default Tarea;
