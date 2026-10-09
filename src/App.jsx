import { useState } from 'react'
import AdminApp from './AdminApp'
import PublicSite from './pages/PublicSite'

export default function App() {
  const [area, setArea] = useState('public')

  return area === 'admin'
    ? <AdminApp onOpenPublic={() => setArea('public')} />
    : <PublicSite onOpenAdmin={() => setArea('admin')} />
}
