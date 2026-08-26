import './App.css'
import Header from "./Components/Header"
import StudentCard from "./Components/StudentCard.jsx"

function App() {

  return (
    <>
      <Header/>
      <StudentCard name="John" course="MERN"/>
      <StudentCard name="Max" course="JS"/>
      <StudentCard name="Alice" course="HTML"/>
    </>
  )
}

export default App
