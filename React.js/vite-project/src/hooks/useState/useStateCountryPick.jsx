import React, {useState} from 'react';

export default function useStateCountryPick() {
  const [coutry, setCountry]= useState("India");
  console.log(country, "country");
  const countries = [
    { label: "India", value: "Delhi"},
     { label: "Australia", value: "Canberra"},
      { label: "China", value: "Berlin"},
       { label: "Japan", value: "Tokyo"},
  ];
  const onchangeFun = (e) => {
    setCountry(e.target.value);
  };
  console.log(country, "country");
  return (
    <div>
      <select value={country}
      onChange={onchangeFun}>
        {countries?.map((country) =>{
          return <option value={country.value}
          >{country.label}</option>
        })}
      </select>
      
      
    </div>
  )
}
