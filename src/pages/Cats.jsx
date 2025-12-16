import { Link } from 'react-router-dom';

export function Cats() {
    return (<div className="animal">
        <h1 align="center">Meet My Cats! 🐱</h1>
        <p align="center">(=^･ｪ･^=) Click on the images to view more (=^･ｪ･^=)</p>
        <div className="gallery">
            <div className="photo-card">
                <Link to="/cats/huihui">
                    <img src="/assets/huihui1.jpeg" alt="HuiHui" style={{objectPosition: '25% 48%'}}/>
                    <span>HuiHui</span>
                </Link>
            </div>
            <div className="photo-card">
                <Link to="/cats/macchiato">
                    <img src="/assets/macchiato1.jpg" alt="macchiato"></img>
                    <span>Macchiato</span>
                </Link>
            </div>
            <div className="photo-card">
                <Link to="/cats/huahua">
                    <img src="/assets/huahua1.JPG" style={{objectPosition: '25% 83%'}} alt="huahua"></img>
                    <p>HuaHua</p>
                </Link>
            </div>
            <div className="photo-card">
                <Link to="/cats/chris">
                    <img src="/assets/chris1.jpeg" alt="chris"></img>
                    <p>Chris</p>
                </Link>
            </div>

        </div>


        <h3 align="center"> Done viewing?</h3>
        <Link to="/" align="center">← Back to Home</Link>
    </div>)
}