import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './layouts/Layout';
import { Landing } from './pages/Landing';
import { Marketplace } from './pages/Marketplace';
import { ItemDetail } from './pages/ItemDetail';
import { PostItem } from './pages/PostItem';
import { Dashboard } from './pages/Dashboard';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="browse" element={<Marketplace />} />
          <Route path="items/:id" element={<ItemDetail />} />
          <Route path="post" element={<PostItem />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="messages" element={<Dashboard />} />
          <Route path="profile" element={<Dashboard />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
