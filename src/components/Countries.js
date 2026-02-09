// import React, { use } from 'react';
import { useEffect, useState } from 'react';

const Countries = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch('https://country-api-3rey.onrender.com/api')
            .then(res => res.json())
            .then(data => setData(data))
    }, []);
  return (
    <div>{data&&data.map(country => <div key={country.name}>{country.name}</div>)}</div>
  )
}

export default Countries