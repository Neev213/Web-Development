import { useState, useEffect } from "react"
function Counter(){

    const [count, setCount] = useState(0);
    const [color, setColor] = useState("green");
    const [width, setWidth] = useState(window.innerWidth);
    const [height, setHeight] = useState(window.innerHeight);

    useEffect(() => {
        //document.title = `My Component Program`;  // this will not update the tital 
        document.title = `Count:  ${count} ${color}`;// this will updte the title whenever the value changes
    }, [count, color]);// run the upper cide only when the value is updated

    useEffect(() => {
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            console.groupCollapsed("Event listner removed.")
        }
    }, []);



    function addCount(){
        setCount(c => c + 1);
    }
    function subtractCount(){
        setCount(c => c - 1);
    }
    function ChangeColor(){
        setColor(c => c === "green" ? "red" : "green");
    }
    function handleResize(){
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }


    

    return(<>
            <p style={{color: color}}>Count: {count}</p>
            <button onClick={addCount}>Add</button>
            <button onClick={subtractCount}>Subtract</button><br/>
            <button onClick={ChangeColor}>Change Color</button>
            <p>Window Width: {width}</p>
            <p>Window Height: {height}</p>
        </>);
}
export default Counter