import { useEffect, useState } from "react";


function PracticeUseEffect() {
    console.log("render");
    const [main, setMain] = useState(0);
    const [s, setS] = useState(0);
    useEffect(() => {
        console.log("inside use effect");
    }, [s])


    return (
        <div>
            <p>*********</p>
            <button onClick={() => setMain(main + 1)}>{main}</button>
            <button onClick={() => setS(s + 1)}>{s}</button>
        </div>

    );


}


export default PracticeUseEffect;