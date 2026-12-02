/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Nosotros } from './pages/Nosotros';
import { Servicios } from './pages/Servicios';
import { Tratamientos } from './pages/Tratamientos';
import { Planes } from './pages/Planes';
import { ResponsabilidadSocial } from './pages/ResponsabilidadSocial';
import { Contactanos } from './pages/Contactanos';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="nosotros" element={<Nosotros />} />
          <Route path="servicios" element={<Servicios />} />
          <Route path="tratamientos" element={<Tratamientos />} />
          <Route path="planes" element={<Planes />} />
          <Route path="responsabilidad-social" element={<ResponsabilidadSocial />} />
          <Route path="contactanos" element={<Contactanos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
