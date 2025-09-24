import { useState } from "react";

function State() {
    const [count, setCount] = useState(10);

    return (
        <>
           <h2>Counter: {count}</h2>
           <button onClick={() => setCount(count + 5)}>Increment</button>
            <button onClick={() => setCount(count + 5)}>Decrement</button>
        </>
    );
}
export default State;
    