"use client";
import { useState } from "react";

function MyForm() {
  interface FormValues {
    nombre: string;
    apellido: string;
    edad: string;
  }
  const [fromValue, setfromValue] = useState<FormValues>({ nombre: " ", apellido: " ", edad: " " });

  const [data, setData] = useState<FormValues[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputname = e.target.name;
    const inputvalue = e.target.value;

    setfromValue({ ...fromValue, [inputname]: inputvalue });
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setData([fromValue]);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="nombre" value={fromValue.nombre} onChange={handleChange} />
      <input type="text" name="apellido" value={fromValue.apellido} onChange={handleChange} />
      <input type="text" name="edad" value={fromValue.edad} onChange={handleChange} />
      <button type="submit">enviar</button>;
    </form>
  );
}

export default MyForm;
