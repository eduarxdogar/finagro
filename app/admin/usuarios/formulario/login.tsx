import { useState } from "react";


function MyLogin(){
interface DataType {
    email: string;
    password: string;
}

const [loginValue, setLoginValue] = useState({email:"" , password:""});
const[data, setData]= useState<DataType | null> (null);




const handleChange = (event : React.ChangeEvent<HTMLInputElement>)=> {

    const inputName = event.target.name;
    const inputValue = event.target.value;

    setLoginValue(prevState => ({
    ...prevState,   
    [inputName]: inputValue,
}));     
}
const handleSubmit = (event: React.FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    setData(loginValue);
}




return(
    <form onSubmit={handleSubmit}>  
        <div>Email: {loginValue.email}</div>
        <input name="email" value={loginValue.email} onChange={handleChange} />
        <div>Password: {loginValue.password}</div>
        <input name="password"  value={loginValue.password} onChange={handleChange} />
          {data && (
            <div style={{ marginTop: '20px', border: '1px solid green', padding: '10px', color: 'green' }}>
            <h3>Datos enviados:</h3>
            <p>Email: {data.email}</p>
            <p>Password: {data.password}</p>
            </div>
        )}
         <div>Iniciar Sesion<button type="submit" style={{color: 'red'}}>Enviar 
            </button>
            
            </div>
      
    </form>





);
  



}


export default MyLogin;