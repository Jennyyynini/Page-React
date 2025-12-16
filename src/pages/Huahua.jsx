import { Link } from 'react-router-dom';

export function HuaHua() {
    return (
        <div className="animal">
            <h1 align="center">HuaHua</h1>
            <div className="photo-ind">
                <img src="/assets/huahua2.jpg" alt="HuaHua"></img>

                <p>Came to my home on: 2017.05.07</p>
                <p>A stray cat in my neighborhood</p>
                <p>Not afraid of dogs (especially labradors)</p>
                <p>Nonchalant</p>
            </div>

            <h2 align="left" style={{ margin: '20px'}}>Gallery</h2>
            <div className="gallery-ind">
                <img src="/assets/huahua10.jpg" alt="HuaHua" />
                <img src="/assets/huahua9.jpg" alt="HuaHua" />
                <img src="/assets/huahua8.JPG" alt="HuaHua" />
                <img src="/assets/huahua5.jpg" alt="HuaHua" />
                <img src="/assets/huahua7.jpg" alt="HuaHua" />
                <img src="/assets/huahua6.jpg" alt="HuaHua" />
                <img src="/assets/huahua3.jpg" alt="HuaHua" />
                <img src="/assets/huahua4.jpg" alt="HuaHua" />
            </div>

            <Link to="/cats" align="center">← Back</Link>
        </div>
    )
}