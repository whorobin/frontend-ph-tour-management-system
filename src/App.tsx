// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Outlet } from 'react-router'
import './App.css'
import CommonLayout from './components/layout/CommonLayout'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <CommonLayout>
        <Outlet></Outlet>
      </CommonLayout>

    </>
  )
}

export default App
