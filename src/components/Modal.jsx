export default function Modal({ children, titleModal, isOpen, closeModal }) {
    return (
        <>
            {isOpen ? (
                <>
                    <dialog className="flex fixed min-w-3xs z-300 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 rounded-lg bg-light-secundario dark:bg-dark-secundario text-light-font dark:text-dark-font">
                        <div className="size-full overflow-hidden relative flex flex-col justify-center items-center">
                            {titleModal && (
                                <span className="text-2xl">{titleModal}</span>
                            )}
                            {children}
                            <form
                                method="dialog"
                                className="absolute size-7 top-0 right-0 text-xl rounded-full hover:bg-dark-principal/25 dark:hover:bg-light-principal/25 flex justify-center items-center cursor-pointer"
                            >
                                <i
                                    onClick={closeModal}
                                    className="fa fa-remove"
                                ></i>
                            </form>
                        </div>
                    </dialog>
                    <div
                        className="flex fixed z-140 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-dvh w-dvw bg-neutral-950 opacity-50"
                        onClick={closeModal}
                    />
                </>
            ) : null}
        </>
    );
}
