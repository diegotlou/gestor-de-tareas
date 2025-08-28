import { useState } from "react";

export default function FormTarea({ guardar, fechaVencimiento }) {
    const [titulo, setTitulo] = useState("");
    const [contenido, setContenido] = useState("");
    const [progreso, setProgreso] = useState("No iniciado");

    const crearTarea = (e) => {
        e.preventDefault();
        const id =
            Date.now().toString(36) + Math.random().toString(36).substr(2);
        guardar({
            id: id,
            titulo: titulo,
            contenido: contenido,
            fechaVencimiento: fechaVencimiento,
            progreso: progreso,
        });
    };

    return (
        <form id="form-tarea" className="flex flex-col" onSubmit={crearTarea}>
            <label className="mt-2" htmlFor="titulo">
                Título:
            </label>
            <input
                className="w-full px-1 py-0.5 border rounded-lg border-light-font/50 dark:border-dark-font/50 focus:outline-0"
                type="text"
                id="titulo"
                name="titulo"
                required
                onChange={(e) => setTitulo(e.target.value)}
                value={titulo}
            />
            <label className="mt-2" htmlFor="contenido">
                Contenido:
            </label>
            <textarea
                className="px-1 py-0.5 border rounded-lg border-light-font/50 dark:border-dark-font/50 focus:outline-0 resize-none h-28"
                id="contenido"
                name="contenido"
                required
                value={contenido}
                onChange={(e) => setContenido(e.target.value)}
            ></textarea>
            <label className="mt-2" htmlFor="progreso">
                Progreso:
            </label>
            <select
                className="px-1 py-0.5 border rounded-lg border-light-font/50 dark:border-dark-font/50 focus:outline-0"
                id="progreso"
                name="progreso"
                value={progreso}
                onChange={(e) => setProgreso(e.target.value)}
            >
                <option
                    className="bg-light-principal dark:bg-dark-principal"
                    value="No iniciado"
                    id="progreso-n"
                >
                    No iniciado
                </option>
                <option
                    className="bg-light-principal dark:bg-dark-principal"
                    value="En proceso"
                    id="progreso-e"
                >
                    En proceso
                </option>
                <option
                    className="bg-light-principal dark:bg-dark-principal"
                    value="Completado"
                    id="progreso-c"
                >
                    Completado
                </option>
            </select>
            <span className="mt-2">
                Fecha vencimiento: {fechaVencimiento.toLocaleDateString()}
            </span>
            <input
                id="boton-form-tarea"
                className="mt-5 w-fit py-1.5 px-3 self-center cursor-pointer bg-blue-700 hover:opacity-75 rounded-lg text-light-principal dark:bg-blue-400 dark:text-dark-principal"
                type="submit"
                value="Guardar"
            ></input>
        </form>
    );
}
