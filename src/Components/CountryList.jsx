import styles from './CountryList.module.css'
import Spinner from "./Spinner"
import Message from "./Message"
import CountryItem from './CountryItem'

function CountryList({countries, loading}){
    if(loading===true) return <Spinner/>
    if(!countries.length ) return <Message message="Click on the map to add your first Country"/>
    return(
        <ul className={styles.countryList}>
            {countries.map((country)=>{
                return (<CountryItem country={country} key={country.id}/>)
})}
        </ul>
    )
}

export default CountryList