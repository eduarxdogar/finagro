import React, { SelectHTMLAttributes } from 'react';

export const Select = ({ className = '', children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) => {
  return (
    <select
      // ESTILOS CORREGIDOS: Revertido a tema oscuro
      className={`w-full p-2 rounded-lg bg-finagro-dark-700 border border-finagro-dark-600 text-white
                  focus:outline-none focus:ring-2 focus:ring-finagro-blue/50 focus:border-finagro-blue
                  ${className}`}
      {...rest}
    >
      {children}
    </select>
  );
};