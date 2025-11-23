'use client';

import {  useState } from "react";



interface UsersType {
    nombre: string;
    email: string;
    password: string;
    confirmPassword: string;
}

function RegistreUsers(){

const [registre, setRegister]= useState<UsersType  > ({nombre:"", email:"", password:"", confirmPassword:""});

const[data, setData]= useState<UsersType | null> (null);

const [error, setError]= useState<Partial<Record<keyof UsersType, string>>>({});



 const handleChange = (event : React.ChangeEvent<HTMLInputElement>)=> {

    const inputName = event.target.name;
    const inputValue = event.target.value; 
    
    

           setRegister(prevState => ({
        ...prevState,   
        [inputName]: inputValue 
    }));

}
const validate = () => {
    const errors: Partial<Record<keyof UsersType, string>> = {}; // Inicializa como objeto
    
    // VALIDACIÓN 1: Nombre
    if (!registre.nombre.trim()) {
        errors.nombre = 'El nombre es obligatorio'; // ASIGNA a la propiedad
    }

    // VALIDACIÓN 2: Email
    if (!registre.email.trim()) {
        errors.email = 'El email es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registre.email)) {
        errors.email = "El formato del email no es válido"; // ASIGNA a la propiedad
    }

    // VALIDACIÓN 3: Contraseñas
    if (registre.password !== registre.confirmPassword) {
        errors.confirmPassword = 'Las contraseñas no coinciden';
    }
    
    return errors; // Devuelve el objeto de errores
};

const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate(); // <-- Calcula los errores
    setError(validationErrors); // Actualiza el estado de errores
    
    if (Object.keys(validationErrors).length === 0) {
        // 1. Aquí iría la llamada al backend.
        setData(registre); 
        alert('usuario registrado con exito !!');
    } else {
        // No es necesario hacer nada más, el estado ya se actualizó.
    }
};

return(

    <form onSubmit={handleSubmit} noValidate>
        <div>nombre: {registre.nombre} </div>
        <input name="nombre" value={registre.nombre} 
        onChange={handleChange}        
        />
        {error && <span style={{color:'red'}}>{error.nombre}</span>}

        <div>email: {registre.email} </div>
        <input name="email" value={registre.email}     
        onChange={handleChange}/>
         {error.email && <p style={{ color: "red" }}>{error.email} </p>}
        <div>password: {registre.password} </div>
        {error.confirmPassword && <p style={{ color: "red" }}>{error.confirmPassword}</p>}

        <input name="password" value={registre.password} onChange={handleChange} />

        <div>confirmPassword: {registre.confirmPassword} </div>

        {data && (

      <div style={{color:'green'}}>
      <h3>Registrando usuario ...</h3>
      <p>correo: {registre.email}</p>
      <p>nombreCompleto: {registre.nombre} </p>
      <p>contra: {registre.password}</p>

      </div>


        )}
        <div>Registrar 
        <button type="submit"  style={{color: 'red'} }  ></button>

        </div>


    </form>
 );

}
export default RegistreUsers;
