import { BrowserRouter, Route, Routes } from 'react-router'

import PublicLayout from './layouts/PublicLayout'
import { HomePage } from '@/pages/HomePage'

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<PublicLayout />}>
          <Route index element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}