import React, { HTMLProps } from 'react';

export const Label = ({ children, className = '', ...rest }: HTMLProps<HTMLLabelElement>) => {
  return (
    <label 
      // ESTILOS CORREGIDOS: Texto claro
      className={`block text-sm font-medium mb-1 text-gray-300 ${className}`} 
      {...rest}
    >
      {children}
    </label>
  );
};