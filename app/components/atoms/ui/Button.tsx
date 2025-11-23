type ButtonProps = {
  variant?: 'default' | 'secondary'; // Cambiamos 'outline' por 'secondary'
} & React.ButtonHTMLAttributes<HTMLButtonElement>; 

export const Button = ({ 
  variant = 'default', 
  className = '', 
  children, 
  ...props 
}: ButtonProps) => {
  
  const baseStyles = 'px-6 py-2 rounded-lg font-semibold transition-all duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  // --- CORREGIDO: Estilos de Botones (Tema Oscuro) ---
  let variantStyles = '';
  switch (variant) {
    case 'secondary': // El gris para "Cancelar"
      variantStyles = 'bg-finagro-dark-600 text-white hover:bg-finagro-dark-600/80 focus:ring-finagro-dark-600/50';
      break;
    case 'default': // El azul para "Crear"
    default:
      variantStyles = 'bg-finagro-blue text-white hover:bg-finagro-blue/90 focus:ring-finagro-blue/50';
      break;
  }

  return (
    <button 
      className={`${baseStyles} ${variantStyles} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};