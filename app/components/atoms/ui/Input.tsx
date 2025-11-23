import React, { InputHTMLAttributes } from 'react';

export const Input = ({ className = '', type = 'text', ...rest }: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      type={type}
      // ESTILOS CORREGIDOS: Revertido a tema oscuro
      className={`w-full p-2 rounded-lg bg-finagro-dark-700 border border-finagro-dark-600 text-white
                  placeholder-gray-400
                  focus:outline-none focus:ring-2 focus:ring-finagro-blue/50 focus:border-finagro-blue
                  ${className}`}
      {...rest}
    />
  );
};