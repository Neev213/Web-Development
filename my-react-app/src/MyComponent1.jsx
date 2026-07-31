import { useState } from "react";

function MyComponent1(){
    const [car, setCar] = useState({year: 2024, make: "Ford", model: "Mustang"}) ;  // {} javaScript object

    function handleYearChange(event){
        setCar(car => ({...car, year: event.target.value})); // ...car  (spread operator)
    }
    function handleMakeChange(event){
        setCar(c => ({...car, make: event.target.value}));
    }
    function handleModelChange(event){
        setCar(c => ({...car, model: event.target.value}));
    }
    return(
        <div>
            <p>Your favorite car is: {car.year} {car.make} {car.model}</p>

            <input type="number" value={car.year} onChange={handleYearChange}></input>
            <input type="text" value={car.make} onChange={handleMakeChange}></input>
            <input type="text" value={car.model} onChange={handleModelChange}></input>
        </div>
    );
}

export default MyComponent1