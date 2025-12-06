import {useEffect, useState} from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Product from "./Pages/Product"
import Pricing from "./Pages/Pricing"
import Homepage from "./Pages/Homepage"
import NotFound from "./Pages/NotFound"
import Login from "./Pages/Login"
import AppLayout from "./Pages/AppLayout"
import CityList from "./Components/CityList"
import CountryList from "./Components/CountryList"
import City from "./Components/City"
import Form from "./Components/Form"

function App() {
  const [cities, setCities] = useState([])
  const [loading, setLoading] = useState(false)
  const countries = cities.filter((item)=>item.country).map((item)=>({country: item.country,emoji:item.emoji}))
  console.log("countyr",countries);

  useEffect(function(){
    setLoading(true)
    fetch("http://localhost:8000/cities").then((data)=>data.json()).then((cityData)=>setCities(cityData)).catch((err)=>console.log(err))
    setLoading(false)
  },[])

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/product" element={<Product/>}/>
      <Route path="/pricing" element={<Pricing/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/app" element={<AppLayout/>}>
        <Route index element={<Navigate replace to={"cities"}/>}/>
        <Route path="cities" element={<CityList cities={cities} loading={loading}/>}/>
        <Route path="cities/:id" element={<City/>}/>
        <Route path="countries" element={<CountryList loading={countries} countries={countries}/>}/>
        <Route path="form" element={<Form/>}/>
      </Route>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App