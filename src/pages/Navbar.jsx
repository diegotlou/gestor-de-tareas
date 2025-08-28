import { useState } from "react";
import Theme from "../components/icons/Theme";

export default function Navbar() {
    const [fillIcon, setFillIcon] = useState(true);

    const onClick = () => {
        document.body.classList.toggle("dark");
        setFillIcon((prev) => !prev);
    };

    return (
        <header className="z-20 sticky min-h-16 top-0 flex justify-around bg-light-secundario dark:bg-dark-secundario w-full max-sm:flex-col max-sm:justify-center max-sm:items-center">
            <input
                type="checkbox"
                name="menu-desplegable"
                id="menu-desplegable"
                className="peer hidden"
            />
            <label
                htmlFor="menu-desplegable"
                className="hidden z-20 text-4xl font-normal absolute right-2.5 top-2.5 hover:cursor-pointer active:cursor-pointer max-sm:block"
            >
                <i className="fa fa-reorder"></i>
            </label>
            <nav className="max-sm:peer-checked:flex max-sm:peer-checked:justify-center max-sm:peer-not-checked:hidden max-sm:w-full">
                <ul className="flex justify-between h-full max-sm:flex-col max-sm:w-full">
                    <li>
                        <a
                            className="px-4 h-full min-h-14 hover:bg-light-terciario dark:hover:bg-dark-terciario text-light-font dark:text-dark-font flex justify-center items-center cursor-pointer"
                            href="#contacto"
                        >
                            Contacto
                        </a>
                    </li>
                    <li>
                        <a
                            className="px-4 h-full min-h-14 hover:bg-light-terciario dark:hover:bg-dark-terciario text-light-font dark:text-dark-font flex justify-center items-center cursor-pointer"
                            href="https://diegotlou.github.io/diegotlou-portfolio/"
                            target="_blank"
                        >
                            Portafolio
                        </a>
                    </li>
                    <li>
                        <a
                            className="px-4 h-full min-h-14 hover:bg-light-terciario dark:hover:bg-dark-terciario text-light-font dark:text-dark-font flex justify-center items-center cursor-pointer"
                            href="#descripcion"
                        >
                            Sobre este proyecto
                        </a>
                    </li>
                </ul>
            </nav>
            <button
                onClick={onClick}
                className="cursor-pointer min-h-14 max-sm:peer-not-checked:hidden"
            >
                <Theme fill={fillIcon} />
            </button>
        </header>
    );
}
