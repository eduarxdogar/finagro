'use client'; 
import React from 'react';

// Importamos ambas moléculas
import { FormField } from '../molecules/FormField'; 
import { SelectField } from '../molecules/SelectField';
import { Button } from '@/app/components/atoms/ui/Button';

// --- RESTAURADO: Definición de las Props (El Contrato) ---
type PanelDeFiltrosProps = {
  perfil: string;
  numeroDocumento: string;
  nombreCompleto: string;
  usuario: string;
  estado: string;
  area: string;
  tipoUsuario: string;
  onPerfilChange: (value: string) => void;
  onDocumentoChange: (value: string) => void;
  onNombreCompletoChange: (value: string) => void;
  onUsuarioChange: (value: string) => void;
  onEstadoChange: (value: string) => void;
  onAreaChange: (value: string) => void;
  onTipoUsuarioChange: (value: string) => void;
  onConsultar: () => void;
  onLimpiar: () => void;
};


export const PanelDeFiltros = ({
  perfil,
  numeroDocumento,
  nombreCompleto,
  usuario,
  estado,
  area,
  tipoUsuario,
  onPerfilChange,
  onDocumentoChange,
  onNombreCompletoChange,
  onUsuarioChange,
  onEstadoChange,
  onAreaChange,
  onTipoUsuarioChange,
  onConsultar,
  onLimpiar,
}: PanelDeFiltrosProps) => {

  return (
    // ESTILO CORREGIDO: Fondo de tarjeta oscuro
    <div className="bg-finagro-dark-800 p-6 rounded-lg shadow-md mb-6">
      {/* --- CAMBIO AQUÍ: de 'text-xl' a 'text-2xl' --- */}
      <h2 className="text-2xl font-semibold text-white mb-4">Filtros</h2>
      
      {/* ... (el resto de tus campos y botones no cambia) ... */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SelectField
          id="perfil"
          label="Perfiles"
          value={perfil}
          onChange={onPerfilChange}
        >
          <option value="">Todos</option>
          <option value="Administrador">Administrador</option>
          <option value="Operador">Operador</option>
        </SelectField>
        <FormField
          id="documento"
          label="Número de Documento"
          value={numeroDocumento}
          onChange={onDocumentoChange}
        />
        <FormField
          id="nombre"
          label="Nombre Completo"
          value={nombreCompleto}
          onChange={onNombreCompletoChange}
        />
        <FormField
          id="usuario"
          label="Usuario"
          value={usuario}
          onChange={onUsuarioChange}
        />
        <SelectField
          id="estado"
          label="Estado"
          value={estado}
          onChange={onEstadoChange}
        >
          <option value="">Todos</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </SelectField>
        <SelectField
          id="area"
          label="Área"
          value={area}
          onChange={onAreaChange}
        >
          <option value="">Todas</option>
          <option value="Tecnología">Tecnología</option>
          <option value="Operaciones">Operaciones</option>
        </SelectField>
        <SelectField
          id="tipoUsuario"
          label="Tipo de usuario"
          value={tipoUsuario}
          onChange={onTipoUsuarioChange}
        >
          <option value="">Todos</option>
          <option value="Interno">Interno</option>
          <option value="Externo">Externo</option>
        </SelectField>
      </div>
      
      <div className="flex justify-end gap-4 mt-6 pt-4 border-t border-finagro-dark-700">
        <Button variant="secondary" onClick={onLimpiar}>
          Limpiar filtros
        </Button>
        <Button variant="default" onClick={onConsultar}>
          Consultar
        </Button>
      </div>
    </div>
  );
};