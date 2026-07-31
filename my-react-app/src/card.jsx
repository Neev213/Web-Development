import profilePic from './assets/tanjiro-kamado-red-3840x2160-22577.png'

function Card(){
    return(
        <div className="card">
            <img className="card-image" src={profilePic} alt="Tanjiro"></img>
            <h2 className="card-title">Bankai</h2>
            <p className='card-text'>Katenkyokotsu karamatsa shinju</p>
        </div>
    );
}

export default Card