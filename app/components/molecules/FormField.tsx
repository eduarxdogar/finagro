import React from 'react';
import { Label } from '../atoms/ui/Label'; 
import { Input } from '../atoms/ui/Input'; 

// Aquí definimos las props que necesita esta molécula
type FormFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'password' | 'email' | 'number';
};

export const FormField = ({ id, label, value, onChange, type = 'text' }: FormFieldProps) => {
  return (
    <div>
      {/* 1. Usamos el Átomo Label */}
      <Label htmlFor={id}>{label}</Label>
      
      {/* 2. Usamos el Átomo Input */}
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};