//import './App.css'
import Product from './components/Product'
import CounterV1 from './components/CounterV1'

function App() {
  // empty tag can be used to group multiple child elements instead of <div> tag.
  // this empty tag/element is called as "fragment".
  // no HTML element is rendered for the fragment.
  return <>
    <main className="container">
      <h1 className="text-danger">Welcome, React!</h1>
      <p className="text-primary">Day 13 practice app: fragments, props, children, events &amp; toasts.</p>
      <hr/>
      <Product id={101} name="Sony WH-1000XM5" price={29990.0}>
        <div>Top Rated</div>
        <div>20% Off</div>
      </Product>
      <Product id={102} name="Dell XPS 15" price={145000.0}>
        <div>Free Delivery</div>
      </Product>
      <hr/>
      <CounterV1/>
      <hr/>
    </main>
  </>
}

export default App
