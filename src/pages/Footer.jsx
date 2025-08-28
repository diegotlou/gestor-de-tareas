export default function Footer() {
    const email = "diego13579dmc@gmail.com";

    const copyEmail = () => {
        navigator.clipboard.writeText(email);
        alert("Correo copiado :D");
    };

    const sendEmail = () => {
        window.location.href = `mailto:${email}`;
    };

    return (
        <section id="contacto">
            <footer className="h-72 flex flex-col justify-center items-center border-t bg-light-terciario border-light-font/25 dark:bg-dark-terciario dark:border-dark-font/25">
                <span className="text-2xl max-sm:text-xl">Contacto</span>
                <div className="w-full p-5 flex justify-center items-center max-sm:flex-col">
                    <span className="text-lg max-sm:base">Correo: &nbsp;</span>
                    <div className="font-roboto text-lg py-auto px-2 h-8 w-3xs border-2 rounded-md border-light-font/50 dark:border-dark-font/50 max-sm:text-sm">
                        {email}
                    </div>

                    <div className="relative group">
                        <button
                            type="button"
                            aria-describedby="tooltip"
                            className="border-2 rounded-md h-8 w-16 ml-4 mr-1 flex justify-center items-center cursor-pointer after:content-none border-light-font/50 dark:border-dark-font/50 max-sm:mx-0 max-sm:my-2"
                            onClick={copyEmail}
                        >
                            <i className="fa fa-clone"></i>
                        </button>
                        <span
                            role="tooltip"
                            className="absolute bg-light-secundario dark:bg-dark-secundario border-light-font/50 dark:border-dark-font/50 mb-2 border-2 rounded-md min-h-8 px-2 w-max max-w-32 left-1/2 transform -translate-x-1/2 bottom-full opacity-0 invisible group-hover:opacity-100 group-hover:visible"
                        >
                            Copiar correo
                        </span>
                    </div>

                    <div className="relative group">
                        <button
                            type="button"
                            aria-describedby="tooltip"
                            className="border-2 rounded-md relative h-8 w-16 flex justify-center items-center cursor-pointer after:content-none border-light-font/50 dark:border-dark-font/50"
                            onClick={sendEmail}
                        >
                            <i className="fa fa-send-o"></i>
                        </button>
                        <span
                            role="tooltip"
                            className="absolute bg-light-secundario dark:bg-dark-secundario border-light-font/50 dark:border-dark-font/50 mb-2 border-2 rounded-md min-h-8 px-2 w-max max-w-32 left-1/2 transform -translate-x-1/2 bottom-full opacity-0 invisible group-hover:opacity-100 group-hover:visible"
                        >
                            Enviar correo
                        </span>
                    </div>
                </div>
                <span className="opacity-80 max-sm:text-xs">
                    Proyecto hecho con React y Tailwindcss.
                </span>
                <span className="opacity-80 max-sm:text-xs">
                    Imagen hecha por &nbsp;
                    <a
                        className="font-mono"
                        href="https://unsplash.com/es/fotos/lapiz-de-color-alineado-sobre-una-superficie-blanca-l3N9Q27zULw"
                        target="_blank"
                    >
                        Jess Bailey
                    </a>
                    .
                </span>
                <span className="opacity-80 max-sm:text-xs">
                    Iconos obtenidos de{" "}
                    <a
                        className="font-mono"
                        href="https://www.w3schools.com/icons/fontawesome_icons_webapp.asp"
                        target="_blank"
                    >
                        Font Awesome 4
                    </a>{" "}
                    y de{" "}
                    <a
                        className="font-mono"
                        href="https://www.svgrepo.com/"
                        target="_blank"
                    >
                        svgrepo
                    </a>
                    .
                </span>
            </footer>
        </section>
    );
}
