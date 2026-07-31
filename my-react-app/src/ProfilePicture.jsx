function ProfilePicture(){

    const imageUrl = './src/assets/tanjiro-kamado-red-3840x2160-22577.png';

    const handldeClick = (e) => e.target.style.display = "none";
    return(<img onClick={(e) => handldeClick(e)} src={imageUrl}></img>);
}

export default ProfilePicture