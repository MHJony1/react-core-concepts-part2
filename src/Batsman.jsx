import { useState } from "react"

export default function Batsman(){
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);

  const handleSingle = () =>{
    const newRuns = runs + 1;
    setRuns(newRuns);
  }
  const handleFour = () =>{
    const newRuns = runs + 4;
    setRuns(newRuns);
  }
  const handleSix = ()=> {
    const newRuns = runs + 6;
    const updateSixes = sixes + 1;
    setSixes(updateSixes);
    setRuns(newRuns);
  }

  return(
    <div>
      <h2>Player: Bangla Batsman</h2>
      <p><small>Six: {sixes}</small></p>
      {
        runs > 50 && <p>Your score:50</p>
      }
      <h1>Score: {runs}</h1>
      <button onClick={handleSingle}>Single</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  )
}

// export default function Bowler (){

// }