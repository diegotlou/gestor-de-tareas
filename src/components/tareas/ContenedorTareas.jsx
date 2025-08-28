import TareaTablero from "./TareaTablero";

export default function ContenedorTareas({ titulo, tareas, setTareas }) {
    const borrarEnTablero = (tareaId) => {
        const tareasActualizadas = tareas.filter(
            (tarea) => tarea.id !== tareaId
        );
        setTareas(tareasActualizadas);
    };

    const guardarEnTablero = (tareaEditada) => {
        const tareasActualizadas = tareas.map((tarea) =>
            tarea.id === tareaEditada.id ? tareaEditada : tarea
        );
        setTareas(tareasActualizadas);
    };

    return (
        <div className="w-full">
            {titulo && (
                <div className="flex items-center border-b border-light-font/30 dark:border-dark-font/30 mb-2">
                    <i className="fa fa-suitcase text-5xl px-3"></i>
                    <h3 className="text-xl font-semibold">{titulo}</h3>
                </div>
            )}
            <div className="flex flex-wrap gap-3 max-sm:flex-col max-sm:items-center">
                {tareas.map((tarea) => (
                    <TareaTablero
                        key={tarea.id}
                        tarea={tarea}
                        borrarEnTablero={borrarEnTablero}
                        guardarEnTablero={guardarEnTablero}
                    />
                ))}
            </div>
        </div>
    );
}
