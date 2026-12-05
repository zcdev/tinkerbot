import { GiPlainArrow } from 'react-icons/gi';
import Button from './Button';

export default function Download({ onClick }: { onClick: () => void; }) {
    return (
        <Button className="download" onClick={onClick}>
            Download Game <GiPlainArrow className="download-icon" style={{ fontSize: 18, color: 'white', display: 'inline' }} />
        </Button>
    );
}