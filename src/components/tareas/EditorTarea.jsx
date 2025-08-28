import { useState } from "react";
import Calendario from "../Calendario";

export default function EditorTarea({ tarea, guardar, cancelar }) {
    const [titulo, setTitulo] = useState(tarea.titulo);
    const [contenido, setContenido] = useState(tarea.contenido);
    const [fechaVencimiento, setFechaVencimiento] = useState(
        tarea.fechaVencimiento
    );
    const [progreso, setProgreso] = useState(tarea.progreso);

    const guardarEdicion = (e) => {
        e.preventDefault();
        const tareaEditada = {
            ...tarea,
            titulo: titulo,
            contenido: contenido,
            fechaVencimiento: fechaVencimiento,
            progreso: progreso,
        };
        guardar(tareaEditada);
    };

    return (
        <>
            <div className="flex items-center font-medium">
                <i className="fa fa-book text-5xl px-2"></i>
                <input
                    type="text"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    className="w-full"
                />
            </div>
            <textarea
                value={contenido}
                onChange={(e) => setContenido(e.target.value)}
                className="mt-2 font-light min-h-4 field-sizing-content resize-none"
            />
            <Calendario
                selectedDate={fechaVencimiento}
                onChange={(date) => setFechaVencimiento(date)}
                isInline={false}
            />
            <select
                value={progreso}
                onChange={(e) => setProgreso(e.target.value)}
                className="font-light mt-1.5"
            >
                <option
                    className="bg-light-principal dark:bg-dark-principal"
                    value="No iniciado"
                >
                    No iniciado
                </option>
                <option
                    className="bg-light-principal dark:bg-dark-principal"
                    value="En proceso"
                >
                    En proceso
                </option>
                <option
                    className="bg-light-principal dark:bg-dark-principal"
                    value="Completado"
                >
                    Completado
                </option>
            </select>
            <div className="mt-3">
                <button
                    className="cursor-pointer py-1.5 px-3 bg-blue-700 hover:opacity-75 rounded-lg text-light-principal dark:bg-blue-400 dark:text-dark-principal mr-2"
                    onClick={guardarEdicion}
                >
                    Guardar
                </button>
                <button
                    className="cursor-pointer py-1.5 px-3 rounded-lg hover:bg-light-font/15"
                    onClick={cancelar}
                >
                    Cancelar
                </button>
            </div>
        </>
    );
}
