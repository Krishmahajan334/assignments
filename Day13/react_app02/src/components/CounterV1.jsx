import { toast } from 'react-toastify'

export default function CounterV1() {
  function handleIncrClick() {
    //alert("Increment Clicked!")
    toast.success('Added 1 item!')
  }
  function handleDecrClick() {
    //alert("Decrement Clicked!")
    toast.error('Removed 1 item!', { autoClose: 2000, position: 'top-center', theme: 'colored' })
  }
  function handleResetClick(e) {
    //alert("Reset Clicked! " + e.target)
    toast('Counter Reset!')
  }
  function handleChange(e) {
    console.log('Input Text: ', e.target.value)
  }
  return <div>
    <h3>Counter V1</h3>
    <p>Practice Demo: Events &amp; Toast Alerts</p>
    <div>
      <input type="text" placeholder="Enter note..." onChange={handleChange}/>
    </div>
    <button onClick={handleIncrClick} className="btn btn-primary m-2">Increment</button>
    <button onClick={handleDecrClick} className="btn btn-danger m-2">Decrement</button>
    <button onClick={handleResetClick} className="btn btn-success m-2">Reset</button>
  </div>
}
