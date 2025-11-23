import React, { useState } from "react";



function MyInputfroms(){

interface DataType {
    first: string;
    last: string;
    age: string;
}


    const [fromvalue, setFromValue] = useState({first:"" , last:"", age:""});

    const[data, setData]= useState<DataType | null> (null);

     
    


    const handlerChange = (event : React.ChangeEvent<HTMLInputElement>)=> {

        const inputName = event.target.name;


        const inputValue = event.target.value;

        setFromValue(prevState => ({
        ...prevState,   
        [inputName]: inputValue 
    }));
    }

    const handlerSubmit = (event: React.FormEvent<HTMLFormElement>)=>{
        event.preventDefault();
        setData(fromvalue);
        console.log(fromvalue);
    };
    return(
        <form onSubmit={handlerSubmit}>  
            <div>Nombre: {fromvalue.first}</div>
            <input name="first" value={fromvalue.first} onChange={handlerChange} />
            <div>Apellido {fromvalue.last}</div>
            <input name="last"  value={fromvalue.last} onChange={handlerChange} />
            <div>Edad: {fromvalue.age}</div>
            <input name="age"  value={fromvalue.age} onChange={handlerChange} />
            <div><button type="submit">Enviar</button></div>
            {data && (
                <div style={{ marginTop: '20px', border: '1px solid green', padding: '10px', color: 'green' }}>
                <h3>Datos enviados:</h3>
                <p>Nombre: {data.first}</p>
                <p>Apellido: {data.last}</p>
                <p>Edad: {data.age}</p>
                </div>
               
            )}
        </form>
        
    );


}

export default MyInputfroms;