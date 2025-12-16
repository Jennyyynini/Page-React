import { Link } from 'react-router-dom';

export function HuiHui() {
    return (<div className="animal">
        <h1 align="center">HuiHui</h1>
        <div className="photo-ind">
            <img src="/assets/huihui2.jpg" alt="HuiHui"></img>

            <p>Came to my home on: 2014.06.18</p>
            <p>Likes to eat eat eat</p>
            <p>Was picked up my me from a trash can</p>
            <p>Smarter than me</p>
        </div>

        <h2 align="left" style={{ margin: '20px'}}>Gallery</h2>
        <div className="gallery-ind">
            <img src="/assets/huihui8.JPG" alt="HuiHui" />
            <img src="/assets/huihui6.jpeg" alt="HuiHui" />
            <img src="/assets/huihui5.jpg" alt="HuiHui" />
            <img src="/assets/huihui10.png" alt="HuiHui" />
            <img src="/assets/huihui3.jpg" alt="HuiHui" />
            <img src="/assets/huihui4.jpeg" alt="HuiHui" />
            <img src="/assets/huihui9.jpg" alt="HuiHui" />
            <img src="/assets/huihui7.jpeg" alt="HuiHui" />
        </div>

        <Link to="/cats" align="center">← Back</Link>
    </div>)
}