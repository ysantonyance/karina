import './MainFont.css'
function MainFont({cityName, country}) {

    return (
        <>
            <div className='text'>
                <h1>{cityName}, {country}!</h1>
            </div>

        </>
    )
}

export default MainFont
