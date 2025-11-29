import { useState } from "react";

function Salom() {
  return <h1>Salom React!</h1>;
}
function Card() {
    return <h1>Salom card</h1>
}
function Button() {
    return <h1>salom Button</h1>
}
function USERinfo() {
    return <h1>Salom USERinfo</h1>
}
function Counter() {
    const [son, setSon] = useState(0);
    return (
        <div>
            <h1>{son}</h1>
            <button onClick={() => setSon(son + 1)}>+</button>
        </div>
    );
}

export {Salom, Card, Button, USERinfo, Counter };