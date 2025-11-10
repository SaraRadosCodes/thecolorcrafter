import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login.jsx'

const App = () => {
  return (
    <>
      <Routes>
       <Route path="/" element={<Login />}>
       <Route index element={<Feed />} />
        <Route path="profile" element={<Profile />} />
        <Route path="create-post" element={<CreatePost />} />
        <Route path="chat" element={<ChatBox />} />
        <Route path="layout" element={<Layout />} />
        <Route path="discover" element={<Discover />} />
       </Route>
      </Routes>
    </>
  )
}

export default App