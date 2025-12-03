import { useState } from 'react'
import { useEffect } from 'react'

import './App.css'
import FlipCard from './components/FlipCard.jsx'
import Loading from './components/Loading.jsx'

function App() {
  const [flashCard, setFlashCard] = useState(0);
  const [loading, setLoading] = useState(true);

  const cards = [
    
    {
      question: "How old are you?",
      answer: 42
    },
    {
      question: "What is the fastest land animal?",
      answer: "Cheetah"
    },

    
    {
      question: "How many continents are there?",
      answer: "Seven."
    },
    {
      question: "What gas do plants breathe in?",
      answer: "Carbon dioxide."
    },
    {
      question: "Who painted the Mona Lisa?",
      answer: "Leonardo da Vinci."
    }
  ];

  useEffect(() => {
    setLoading(true)

    setTimeout(async () => {
      // fetch logic
      try {
        const res = await fetch('https://opentdb.com/api.php?amount=10')
        const returnData = await res.json();
        
        console.log(returnData);

        const cards2 = returnData.results.map(c => ({
          
          question: c.question,
          answer: c.correct_answer

        }));

        setFlashCard(cards2)
        
        // setFlashCard(cards)
        
        setLoading(false)

        return () => clearTimeout(time)

      } catch (error) {

      }
    }, 1000);
    

  }, [])

  if (loading) {

    
    return <Loading />
  }

  return (
    <div>

      
      <h1>My Project</h1>
      <h3 id='sub-Heading'>by Camille Jones</h3>

      
      {flashCard.map(c => (
        <FlipCard question={c.question} answer={c.answer} />


      

      ))

      }

    </div>
  )
}

export default App

