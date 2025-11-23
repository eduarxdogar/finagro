'use client'; 
import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation'; 
import Link from 'next/link';
// Importamos los organismos y el tipo de usuario
import { PanelDeFiltros } from '@/app/components/organisms/PanelDeFiltros';
import { TablaDeResultados,UsuarioType } from '@/app/components/organisms/TablaDeResultados'; 
import { Button } from '@/app/components/atoms/ui/Button';
import RegistreUsers from '../usuarios/formulario/registro-usuario';
// ... (tus INITIAL_USERS no cambian) ...
const INITIAL_USERS: UsuarioType[] = [
  { id: '101', nombreCompleto: 'Eduar Dogar', usuario: 'edogar', documento: '123456789', perfil: 'Administrador', estado: 'activo', correo: 'edogar@finagro.com', area: 'Tecnología' },
  { id: '102', nombreCompleto: 'Ana María', usuario: 'amaria', documento: '987654321', perfil: 'Consultor', estado: 'inactivo', correo: 'amaria@finagro.com', area: 'Operaciones' },
  { id: '103', nombreCompleto: 'Carlos Pérez', usuario: 'cperez', documento: '112233455', perfil: 'Operador', estado: 'activo', correo: 'cperez@finagro.com', area: 'Tecnología' },
];

const AdminUsuariosPage = () => {
  // ... (toda tu lógica de 'useState', 'handleToggleEstado', 'handleConsultar', 'handleLimpiarFiltros' sigue aquí) ...
  const [perfil, setPerfil] = useState('');
  const [numeroDocumento, setNumeroDocumento] = useState('');
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [usuario, setUsuario] = useState('');
  const [estado, setEstado] = useState('');
  const [area, setArea] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState('');
  const [usuarios, setUsuarios] = useState(INITIAL_USERS);
  const router = useRouter(); 
  const pathname = usePathname();

  const handleToggleEstado = (id: string) => {
    setUsuarios(prevUsuarios => {
      const nuevosUsuarios = prevUsuarios.map(user => {
        if (user.id === id) {
          const nuevoEstado: UsuarioType['estado'] = user.estado === 'activo' ? 'inactivo' : 'activo';
          console.warn(`[AUDITORÍA LOG] Usuario ${user.usuario} (ID: ${id}) cambiado a estado: ${nuevoEstado}.`);
          return { ...user, estado: nuevoEstado };
        }
        return user;
      });
      return nuevosUsuarios;
    });
  };

  const handleConsultar = () => {
    const params = new URLSearchParams();
    if (perfil) params.set('perfil', perfil);
    if (numeroDocumento) params.set('documento', numeroDocumento);
    if (nombreCompleto) params.set('nombre', nombreCompleto);
    if (usuario) params.set('usuario', usuario);
    if (estado) params.set('estado', estado);
    if (area) params.set('area', area);
    if (tipoUsuario) params.set('tipoUsuario', tipoUsuario);
    const queryString = params.toString();
    router.push(`${pathname}?${queryString}`);
  };

  const handleLimpiarFiltros = () => {
    setPerfil('');
    setNumeroDocumento('');
    setNombreCompleto('');
    setUsuario('');
    setEstado('');
    setArea('');
    setTipoUsuario('');
    router.push(pathname);
  };

  return (
    // ESTILO CORREGIDO: Fondo oscuro para la página principal
    <main className="p-8 max-w-7xl mx-auto bg-white min-h-screen">
     

       <div>
      <h1>registro de usuarios </h1>
      <RegistreUsers />
    </div>
    </main>
  );
};

export default AdminUsuariosPage;