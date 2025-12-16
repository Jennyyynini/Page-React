import { Link } from 'react-router-dom';

export function Chris() {
    return (
        <div className="animal">
            <h1 align="center">Chris</h1>
            <div className="photo-ind">
                <img src="/assets/chris12.jpg" alt="Chris"></img>

                <p>Came to my home on: 2017.09.28</p>
                <p>A stray cat in my neighborhood</p>
                <p>Barely has any teeth left</p>
                <p>Introvert</p>
            </div>

            <h2 align="left" style={{ margin: '20px'}}>Gallery</h2>
            <div className="gallery-ind">
                <img src="/assets/chris7.jpg" alt="Chris" />
                <img src="/assets/chris10.JPG" alt="Chris" />
                <img src="/assets/chris3.jpeg" alt="Chris" />
                <img src="/assets/chris4.jpeg" alt="Chris" />
                <img src="/assets/chris2.jpg" alt="Chris" />
                <img src="/assets/chris8.jpeg" alt="Chris" />
                <img src="/assets/chris9.jpeg" alt="Chris" />
                <img src="/assets/chris6.jpeg" alt="Chris" />
            </div>

            <Link to="/cats" align="center">← Back</Link>
        </div>
    )
}