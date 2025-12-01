import { useState } from 'react';

import '../App.css';

function FlipCard({question, answer}) {
  const [cardFlip, setCardFlip] = useState(false)
  

  const cardClick = () => {
    setCardFlip(!cardFlip);
  }
  // question = "How old are you?"
  // console.log("This is the question" + question);
  // console.log("This is the answer" + answer);
  
  return (
    <div className='flipCard'>
        <p>{cardFlip ? answer : question}</p>
        <button onClick={cardClick}>Flip</button>
   
     </div>
  )
}

export default FlipCard