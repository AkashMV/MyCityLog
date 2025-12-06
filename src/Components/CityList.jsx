import styles from './CityList.module.css'
import Spinner from "./Spinner"
import Message from "./Message"
import CityItem from './CityItem'

function CityList({cities, loading}){
    if(loading===true) return <Spinner/>
    if(!cities.length ) return <Message message="Click on the map to add your first city"/>
    return(
        <ul className={styles.cityList}>
            {cities.map((city)=>{
                return (<CityItem city={city} key={city.id}/>)
})}
        </ul>
    )
}

export default CityList