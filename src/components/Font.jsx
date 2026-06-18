import './Font.css'
function Font({facts}) {

  return (
    <>
        <div className='text'>
            <div className='name'>Interesting facts: </div>
            <div className='number'>1) {facts[0]}</div> {/*The fastest elevator in the world is located in the Shanghai Tower: it travels at 65 km/h to reach the 118th floor in 55 seconds.*/}
            <div className='mail'>2) {facts[1]}</div> {/*Shanghai is the 3rd biggest city in the world*/}
            <div className='mail'>3) {facts[2]}</div> {/*Shanghai is home to the tallest building in China*/}
        </div>

    </>
  )
}

export default Font
