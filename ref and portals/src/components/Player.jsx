// import { useState } from "react";

// export default function Player() {
//   const [enteredPlayerName, SetEnteredPlayerName] = useState("");
//   const [submitted, setSubmitted] = useState(false);

//   function handleChange(event) {
//     setSubmitted(false);
//     SetEnteredPlayerName(event.target.value);
//   }

//   function handleClick(){
//     setSubmitted(true);
//   }

//   return (
//     <section id="player">
//       <h2>Welcome {submitted ? enteredPlayerName : 'unknown entity'}</h2>
//       <p>
//         <input type="text" onChange={handleChange} value={enteredPlayerName}/>
//         <button onClick={handleClick}>Set Name</button>
//       </p>
//     </section>
//   );
// }

// with ref:
import { useState, useRef } from "react";

export default function Player() {
  const playerName = useRef();
  const [enteredPlayerName, SetEnteredPlayerName] = useState();

  function handleClick() {
    SetEnteredPlayerName(playerName.current.value);
    playerName.current.value =''; //don't user ref to manipulate dom values directly just simpler cases like this
  }

  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName ?? "unknown entity"}</h2>
      <p>
        <input ref={playerName} type="text"/>
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
