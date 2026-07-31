//Click event = An iteraction when a user clicks on a button
//              We can respond to clicks by passing
//              a callback to the oneClick event handler

function ButtonClick(){

    let count = 0;

    const handleClick = (e) => e.target.textContent = "Yokoso";

    /* const handleClick = (name) => {
        if(count < 3){
            count++;
            console.log(`${name} you clicked me ${count} time/s`);
        }
            else{
                console.log(`${name} stop clicking me!`);
            }
        
    };

    const handleClick2 = (name) => console.log(`${name} stop clicking me`);
*/
    return(<button onDoubleClick={(e) => handleClick(e)}>Click Me</button>);


}

export default ButtonClick