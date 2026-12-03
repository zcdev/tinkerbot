import { GiPlainArrow } from "react-icons/gi";

export default function Download() {
    return (
        <button className="download bg-black inline-block py-2 px-3 rounded-xl font-bold">
            Download Game <GiPlainArrow className="download-icon" style={{ fontSize: 18, color: 'white', display: 'inline' }} />
        </button>
    );
}