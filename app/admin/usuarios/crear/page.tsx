'use client'; 

import React, { useState } from 'react';
import Link from 'next/link';
import { FormField } from '@/app/components/molecules/FormField'; 
import { SelectField } from '@/app/components/molecules/SelectField'
import { Button } from '@/app/components/atoms/ui/Button'; 


const AdminCrearUsuarioPage = () => {
  // ... (toda tu lógica de 'useState', 'handleChange', 'handleSubmit' sigue aquí) ...
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    numeroDocumento: '',
    usuario: '',
    area: '',
    perfil: '',
    correo: '', 
  });

  const handleChange = (id: keyof typeof formData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Datos a enviar (simulación):', formData);
    alert('Usuario creado con éxito (simulación de envío)');
  };
  
  const backUrl = '/admin/usuarios';

  return (
    <main className="p-8 max-w-4xl mx-auto bg-finagro-dark-900 min-h-screen">
      
      <div className="flex items-center gap-4 mb-6">
        <Link 
          href={backUrl} 
          className="text-finagro-blue hover:text-finagro-blue/80 font-bold text-2xl"
        >
          &larr;
        </Link>
        {/* --- CAMBIO AQUÍ: de 'font-bold' a 'font-semibold' --- */}
        <h1 className="text-3xl font-semibold text-white">Crear Nuevo Usuario</h1>
      </div>

      {/* --- Contenedor del Formulario --- */}
      <form onSubmit={handleSubmit} className="bg-finagro-dark-800 p-6 rounded-lg shadow-md">
        
        {/* ... (El resto de tu formulario y botones no cambia) ... */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <FormField
            id="nombreCompleto"
            label="Nombre Completo"
            value={formData.nombreCompleto}
            onChange={(v) => handleChange('nombreCompleto', v)}
          />
          <FormField
            id="numeroDocumento"
            label="Número de Documento"
            value={formData.numeroDocumento}
            onChange={(v) => handleChange('numeroDocumento', v)}
          />
          <FormField
            id="usuario"
            label="Usuario (Login)"
            value={formData.usuario}
            onChange={(v) => handleChange('usuario', v)}
          />
          <FormField
            id="correo"
            label="Correo Electrónico"
            type="email" 
            value={formData.correo}
            onChange={(v) => handleChange('correo', v)}
          />
          <SelectField
            id="area"
            label="Área"
            value={formData.area}
            onChange={(v) => handleChange('area', v)}
          >
            <option value="">Seleccione...</option>
            <option value="Tecnología">Tecnología</option>
            <option value="Operaciones">Operaciones</option>
            <option value="Gerencia">Gerencia</option>
          </SelectField>
          <SelectField
            id="perfil"
            label="Perfil"
            value={formData.perfil}
            onChange={(v) => handleChange('perfil', v)}
          >
            <option value="">Seleccione...</option>
            <option value="Admin">Administrador</option>
            <option value="Operador">Operador</option>
            <option value="Consultor">Consultor</option>
          </SelectField>
        </div>
        <div className="flex justify-end gap-4 pt-4 border-t border-finagro-dark-700">
          <Link href={backUrl}>
            <Button type="button" variant="secondary">
              Cancelar
            </Button>
          </Link>
          <Button type="submit" variant="default">
            Crear Usuario
          </Button>
        </div>
      </form>
    </main>
  );
};

export default AdminCrearUsuarioPage;