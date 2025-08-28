export default function Descripcion() {
    return (
        <section
            className="h-dvh flex flex-col justify-center items-center"
            id="descripcion"
        >
            <h2 className="text-2xl">Sobre este proyecto</h2>
            <p className="w-4/5 mt-3 max-w-4xl">
                Agrega tareas dando click a una fecha en el calendario. Ponle un
                título, una breve descripción y el progreso que llevas. Las
                puedes editar dando click en la tarea, después haz click en el
                apartado a editar.
            </p>
            <p className="w-4/5 mt-2 max-w-4xl">
                Este es un "demo" de un proyecto que hice con React, Django y
                MySQL. El código está en{" "}
                <a
                    className="font-mono"
                    href="https://github.com/diegotlou/tablero-tareas"
                    target="_blank"
                >
                    Github
                </a>
                , actualmente el proyecto está desactualizado, espero pronto
                actualizarlo y subirlo a producción.
            </p>
        </section>
    );
}
