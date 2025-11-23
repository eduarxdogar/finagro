import React from 'react';
import { Label } from '../atoms/ui/Label'; // Importamos el Átomo Label
import { Select } from '../atoms/ui/Select'; // Importamos el Átomo Select

// Definimos las props
type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode; // Para pasar las <option>
};

export const SelectField = ({ id, label, value, onChange, children }: SelectFieldProps) => {
  return (
    <div>
      {/* 1. Usamos el Átomo Label */}
      <Label htmlFor={id}>{label}</Label>
      
      {/* 2. Usamos el Átomo Select */}
      <Select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {children}
      </Select>
    </div>
  );
};