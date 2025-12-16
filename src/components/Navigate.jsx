import { Link } from 'react-router-dom';

export function Navigate() {

    return (
        <nav>
            <Link to="/">Home</Link> |
            <Link to="/cats">Cats</Link>
        </nav>
    );
}

