
import './App.css'
import Card from './components/Card'
import Card1 from './components/Card1'
import Form from './components/Form'

function App() {

  return (
    <>
    <h1 className="text-3xl font-bold underline bg-amber-700 text-white p-4 ">
    Hello world!
  </h1>
    <button className=" m-12 p=10 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-4xl">
    Button
  </button>
  <div className='grid grid-cols-4 gap-4 m-12'>

    <Card />
    <Card1 featured="Tauhid" 
    name="Modern Design Solutions"
    description="Discover cutting-edge design patterns and UI components that elevate your digital experiences."
    view="234 views"
    />
    <Card1 
    featured="John Doe"
    name="Innovative Web Solutions"
    description="Explore the latest trends in web development and design."
    view="456 views"
    />
  <Card />
  </div>

  <Form />

    </>
  )
}

export default App
