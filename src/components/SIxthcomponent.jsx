import { useState } from "react"

const Sixthcomponent =() =>{
    const [number, setnumber] = useState(50);
    return(
        <div className="Sixthcomponent">
            <h1>Welcome to my sixth component</h1>
            <h4>The current weight is: {number}</h4>
            <button onClick={ () => setnumber(55)}>Click to change the current weight</button>
        </div>
    )
}
export default Sixthcomponent;