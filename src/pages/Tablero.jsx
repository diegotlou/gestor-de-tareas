import { useState } from "react";
import { Calendario, ContenedorTareas, FormTarea, Modal } from "../components";

export default function Tablero() {
    const [tareas, setTareas] = useState([]);
    const [abrirModal, setAbrirModal] = useState(false);
    const [selectedDate, setSelectedDate] = useState(new Date());

    const mostrarForm = (date) => {
        setSelectedDate(date);
        setAbrirModal(true);
    };

    const cerrarModal = () => {
        setAbrirModal(false);
    };

    const guardar = (tarea) => {
        setTareas((prev) => [...prev, tarea]);
        cerrarModal();
    };

    return (
        <>
            <h1 className="text-3xl mt-5 text-center">Gestor de tareas</h1>
            <div className="w-full mt-5 flex justify-center gap-3.5 max-sm:flex-col max-sm:items-center">
                <Calendario
                    selectedDate={selectedDate}
                    onChange={(date) => mostrarForm(date)}
                    isInline={true}
                />
                <Modal
                    titleModal={"Crear tarea"}
                    isOpen={abrirModal}
                    closeModal={cerrarModal}
                >
                    <FormTarea
                        guardar={guardar}
                        fechaVencimiento={selectedDate}
                    />
                </Modal>
                <div className="max-w-3xl w-full">
                    <ContenedorTareas
                        titulo={"Tareas"}
                        tareas={tareas}
                        setTareas={setTareas}
                    />
                </div>
            </div>
        </>
    );
}
