import React, { useRef } from 'react'
import './Testimonoals.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const userDetails = [
    {
        id: 1,
        img: user_1,
        userName: 'Emily Williams 1',
        address: 'Edusity, USA',
        desc: "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations."
    },
    {
        id: 2,
        img: user_2,
        userName: 'William Jackson 2',
        address: 'Edusity, USA',
        desc: "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations."
    },
    {
        id: 3,
        img: user_3,
        userName: 'Emily Williams 3',
        address: 'Edusity, USA',
        desc: "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations."
    },
    {
        id: 4,
        img: user_4,
        userName: 'Emily Williams 4',
        address: 'Edusity, USA',
        desc: "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations."
    },
]

function Testimonoals() {

    const sliderr = useRef(null);  
     let tx = useRef(0);   

    const slideForward = (() => {
        if (tx > -50) {
            tx -= 25
        };
        sliderr.current.style.transform = `translateX(${tx}%)`;
    })

    const slideBackward = (() => {
        if (tx < 0) { 
            tx += 25 
        };
        sliderr.current.style.transform = `translateX(${tx}%)`;
    })



    return (
        <>
            <div className="testimonoals">
                <img src={back_icon} alt="back button icon" className='back-btn' onClick={slideBackward} />
                <img src={next_icon} alt="next button icon" className='next-btn' onClick={slideForward} />
                <div className="slider">
                    <ul ref={sliderr}>
                        {userDetails.map((userDetail) => (
                            <li key={userDetail.id}>
                                <div className="slide">
                                    <div className="user-info">
                                        <img src={userDetail.img} alt={userDetail.userName} />
                                        <div>
                                            <h3>{userDetail.userName}</h3>
                                            <span>{userDetail.address}</span>
                                        </div>
                                    </div>
                                    <p>
                                        {userDetail.desc}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </>
    )
}

export default Testimonoals