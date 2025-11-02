/**
 * Página de edición de campaña
 * Reutiliza el componente del formulario de creación
 */

'use client';

import { useParams } from 'next/navigation';
import CampanaFormPage from '../../nuevo/page';

export default function EditarCampanaPage() {
  const params = useParams();
  const campanaId = Number(params.id);

  // Reutiliza el componente de formulario pero con ID para modo edición
  return <CampanaFormPage campanaId={campanaId} />;
}
