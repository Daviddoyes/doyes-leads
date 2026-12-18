import { notFound } from 'next/navigation';

// Con un layout raíz por idioma no hay app/not-found.tsx: cualquier ruta que no
// exista cae aquí y enseña el 404 de su idioma, con su <html lang>.
export default function RutaDesconocida() {
  notFound();
}
