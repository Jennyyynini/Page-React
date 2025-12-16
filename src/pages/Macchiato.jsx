import { Link } from 'react-router-dom';

export function Macchiato() {
    return (<div className="animal">
        <h1 align="center">Macchiato</h1>
        <div className="photo-ind">
            <img src="/assets/ma1.jpg" alt="Macchiato"></img>

            <p>Came to my home on: 2016.08.13</p>
            <p>I used to be allergic to her</p>
            <p>Smart, doesn't really like food</p>
            <p>Likes to be warm</p>
        </div>

        <h2 align="left" style={{ margin: '20px'}}>Gallery</h2>
        <div className="gallery-ind">
            <img src="/assets/ma2.JPG" alt="Macchiato" />
            <img src="/assets/ma3.jpeg" alt="Macchiato" />
            <img src="/assets/ma6.jpg" alt="Macchiato" />
            <img src="/assets/ma9.jpeg" alt="Macchiato" />
            <img src="/assets/ma5.jpeg" alt="Macchiato" />
            <img src="/assets/ma4.jpeg" alt="Macchiato" />
            <img src="/assets/ma10.jpg" alt="Macchiato" />
            <img src="/assets/ma7.jpg" alt="Macchiato" />
        </div>

        <Link to="/cats" align="center">← Back</Link>
    </div>

    )
}