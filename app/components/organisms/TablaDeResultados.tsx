'use client'; 
import React from 'react';
import Link from 'next/link';

// --- ARREGLO 1: Tipo de Usuario Alineado con el PDF ---
export type UsuarioType = {
  id: string;
  nombreCompleto: string;
  usuario: string;
  documento: string;
  perfil: string;
  estado: 'activo' | 'inactivo';
  correo: string;
  area: string;
};
type TablaDeResultadosProps = {
  usuarios: UsuarioType[]; 
  onToggleEstado: (id: string) => void; 
  nombreFiltro: string;
  documentoFiltro: string;
  estadoFiltro: string;
  perfilFiltro: string; 
  usuarioFiltro: string; 
  areaFiltro: string; 
  tipoUsuarioFiltro: string; 
};


export const TablaDeResultados = ({
  usuarios,
  onToggleEstado,
  nombreFiltro,
  documentoFiltro,
  estadoFiltro,
  perfilFiltro, 
  usuarioFiltro, 
  areaFiltro, 
  tipoUsuarioFiltro, 
}: TablaDeResultadosProps) => {

  // ... (tu lógica de 'usuariosFiltrados' no cambia) ...
  const usuariosFiltrados = usuarios.filter((usuario) => {
    const nombreEnMinusculas = usuario.nombreCompleto.toLowerCase();
    const filtroNombreEnMinusculas = nombreFiltro.toLowerCase();
    const perfilEnMinusculas = usuario.perfil.toLowerCase();
    const filtroPerfilEnMinusculas = perfilFiltro.toLowerCase();
    const areaEnMinusculas = usuario.area.toLowerCase();
    const filtroAreaEnMinusculas = areaFiltro.toLowerCase();
    const pasaFiltroNombre = !filtroNombreEnMinusculas || nombreEnMinusculas.includes(filtroNombreEnMinusculas); 
    const pasaFiltroPerfil = !filtroPerfilEnMinusculas || perfilEnMinusculas.includes(filtroPerfilEnMinusculas); 
    const pasaFiltroDocumento = !documentoFiltro || usuario.documento.includes(documentoFiltro);
    const pasaFiltroArea = !filtroAreaEnMinusculas || areaEnMinusculas.includes(filtroAreaEnMinusculas);
    const pasaFiltroEstado = !estadoFiltro || usuario.estado === estadoFiltro;
    const pasaFiltroTipoUsuario = !tipoUsuarioFiltro || usuario.perfil.toLowerCase().includes(tipoUsuarioFiltro.toLowerCase());
    const pasaFiltroUsuario = !usuarioFiltro || usuario.usuario.toLowerCase().includes(usuarioFiltro.toLowerCase());
    return pasaFiltroNombre && pasaFiltroDocumento && pasaFiltroEstado && pasaFiltroPerfil && pasaFiltroUsuario && pasaFiltroArea && pasaFiltroTipoUsuario;
  });

  return (
    // ESTILO CORREGIDO: Fondo de tarjeta oscuro
    <div className="bg-finagro-dark-800 p-6 rounded-lg shadow-md">
      {/* --- CAMBIO AQUÍ: de 'text-xl' a 'text-2xl' --- */}
      <h2 className="text-2xl font-semibold text-white mb-4">Resultados</h2>
      
      {/* ... (el resto de tu tabla no cambia) ... */}
      <table className="w-full text-left text-sm text-gray-300">
        <thead>
          <tr className="border-b border-finagro-dark-700">
            <th className="pb-2 font-semibold">Nombre Completo</th>
            <th className="pb-2 font-semibold">Usuario</th>
            <th className="pb-2 font-semibold">Correo Electrónico</th>
            <th className="pb-2 font-semibold">Área</th>
            <th className="pb-2 font-semibold">Perfiles</th>
            <th className="pb-2 font-semibold text-center" colSpan={3}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuariosFiltrados.length > 0 ? (
            usuariosFiltrados.map((usuario) => (
              <tr key={usuario.id} className="border-b border-finagro-dark-700 hover:bg-finagro-dark-700/50">
                <td className="py-3">{usuario.nombreCompleto}</td>
                <td className="py-3">{usuario.usuario}</td>
                <td className="py-3">{usuario.correo}</td>
                <td className="py-3">{usuario.area}</td>
                <td className="py-3">{usuario.perfil}</td>
                <td className="py-3 text-center">
                    <Link href={`/admin/usuarios/${usuario.id}/editar`} className="text-finagro-blue hover:text-finagro-blue/80">
                      Editar
                    </Link>
                </td>
                <td className="py-3 text-center">
                    <button className="text-gray-400 hover:text-gray-300">
                      Consultar
                    </button>
                </td>
                <td className="py-3 text-center">
                  <button 
                    onClick={() => onToggleEstado(usuario.id)} 
                    className={`font-semibold ${usuario.estado === 'activo' ? 'text-red-400' : 'text-green-400'} hover:opacity-80`}
                  >
                    {usuario.estado === 'activo' ? 'Inactivar' : 'Activar'}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} className="text-center py-8 text-gray-400">
                No se encontraron usuarios que coincidan con los filtros.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};