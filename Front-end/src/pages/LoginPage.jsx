import React from 'react'
import LeftPanel from '../components/Login/LeftPanel'
import LoginForm from '../components/Login/LoginForm'

const LoginPage = () => {
  return (
     <div className="h-full flex ">

      <div className="hidden lg:block flex-3 h-full">
        <LeftPanel />
      </div>

      <LoginForm />

    </div>
  )
}

export default LoginPage