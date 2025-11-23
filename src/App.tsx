
import './App.css'
import News from './components/news'


const yediut=[
  {title:"חדשות",  content:"תוכן החדשות"},
  {title:"כלכלה",  content:"תוכן הכלכלה"},
  {title:"בריאות",  content:"תוכן הבריאות"},
  {title:"טכנולוגיה",  content:"תוכן הטכנולוגיה"}
]
function App() {
  

  return (
    <>
    {yediut.map((item)=>(
      <News title={item.title} content={item.content} />
    ))}

    </>
  )
}

export default App
