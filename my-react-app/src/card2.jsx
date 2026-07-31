import profilePic from './assets/sasuke-uchiha-dark-3840x2160-19881.jpg'
function Card2(){
    return(
        <div className="card">
            <img className="card2-image" src={profilePic} alt="Itachi"></img>
            <h2 className="card-title">Itachi Uchiha</h2>
            <p className='card-text'>Mangekyo Sharingan</p>
        </div>
    );
}

export default Card2