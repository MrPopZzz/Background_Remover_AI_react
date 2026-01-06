import { assets, footer_constants } from "../assets/assets";

const Footer = () => {
    return (
        <footer className="flex items-center justify-between gap-4 px-4 lg:px-4 py-3">
            <img src={assets.logo} alt="logo" width={32} />
            <p className="flex-1 border-l border-gray-100 max-sm:hidden">
                &copy; {new Date().getFullYear()} @mrpopz
            </p>
            <div className="flex gap-3">
                {footer_constants.map((item, index) => (
                    <a href={item.url} key={index} target="_blank" rel="noopener noreferrer">
                        <img src={item.logo} alt="logo" width={32} />
                    </a>
                ))}
            </div>
            <p className="text-center text-gray-700 font-medium"></p>
        </footer>
    )
}

export default Footer;