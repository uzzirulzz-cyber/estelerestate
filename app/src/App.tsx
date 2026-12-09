import { HashRouter, Route, Routes } from 'react-router';
import { EstateProvider } from '@/store/EstateStore';
import Home from '@/pages/Home';
import Listings from '@/pages/Listings';
import PropertyDetail from '@/pages/PropertyDetail';
import Advisors from '@/pages/Advisors';
import AdminLayout from '@/pages/admin/AdminLayout';
import Dashboard from '@/pages/admin/Dashboard';
import ListingsAdmin from '@/pages/admin/ListingsAdmin';
import LeadsAdmin from '@/pages/admin/LeadsAdmin';
import Analytics from '@/pages/admin/Analytics';

export default function App() {
  return (
    <EstateProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/listing/:id" element={<PropertyDetail />} />
          <Route path="/advisors" element={<Advisors />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="listings" element={<ListingsAdmin />} />
            <Route path="leads" element={<LeadsAdmin />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
          <Route path="*" element={<Home />} />
        </Routes>
      </HashRouter>
    </EstateProvider>
  );
}
