import { use, useState } from "react"
import './App.css'

const App = () => {

  const [display, setDisplay] = useState('')

  const buttons = [
    { value: 'pow', name: '1' },
    { value: 'sqrt', name: '2' },
    { value: 'C', name: '3' },
    { value: '<-', name: '4' },
    { value: 7, name: '5' },
    { value: 8, name: '6' },
    { value: 9, name: '7' },
    { value: '+', name: '8' },
    { value: 4, name: '9' },
    { value: 5, name: '0' },
    { value: 6, name: 'equal' },
    { value: '-', name: 'plus' },
    { value: 1, name: 'minus' },
    { value: 2, name: '*' },
    { value: 3, name: 'a' },
    { value: '/', name: 'b' },
    { value: '.', name: 'm' },
    { value: 0, name: 'p' },
    { value: '=', name: 'l' },
  ];

  const foo = (val) => {
    if (val === '=') {
      setDisplay(eval(display))
    } else if (val === 'sqrt') {
      setDisplay(Math.sqrt(display))
    } else if (val === 'C') {
      setDisplay('')
    } else if (val === '<-') {
      setDisplay(display.substring(0, display.length - 1))
    } else if (val === 'pow') {
      let num = prompt('enter your pow number')
      setDisplay(Math.pow(display, num))
    }
    else {
      setDisplay(display + val)
    }
  }

  return (
    <section>
      <div> {display} </div>
      <div>
        {buttons.map(el => {
          return (<button key={el.name} onClick={() => foo(el.value)}> {el.value} </button>)
        })}
      </div>
    </section>
  )
}

export default App