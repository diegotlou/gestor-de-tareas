import { useState } from "react";
import EditorTarea from "./EditorTarea";
import Tarea from "./Tarea";

export default function TareaTablero({
    tarea,
    borrarEnTablero,
    guardarEnTablero,
}) {
    const [editando, setEditando] = useState(false);

    const guardarEdicion = (tareaEditada) => {
        guardarEnTablero(tareaEditada);
        setEditando(false);
    };

    const cancelarEdicion = () => {
        setEditando(false);
    };

    return (
        <div
            className="min-w-2xs max-w-xs grow flex flex-col relative rounded-lg border-1 border-light-font/15 dark:border-dark-font/15 p-2"
            id={tarea.id}
            key={tarea.id}
        >
            {editando ? (
                <EditorTarea
                    tarea={tarea}
                    guardar={guardarEdicion}
                    cancelar={cancelarEdicion}
                />
            ) : (
                <>
                    <Tarea
                        tarea={tarea}
                        editando={() => setEditando(true)}
                        borrarEnTablero={borrarEnTablero}
                    />
                </>
            )}
        </div>
    );
}
