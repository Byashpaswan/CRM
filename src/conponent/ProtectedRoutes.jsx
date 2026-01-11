import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoutes = () => {
  console.log(useSelector((state)=>state.auth))
  const {accessToken ,refreshToken,isLoading}= useSelector((state) => state.auth)
  console.log("Accesstoken",accessToken)

  if(isLoading){
    return(
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <span>Checking authentication...</span>
       </div>
    )
  }

  if (!accessToken && refreshToken) {

    return <p>Restoring Session...</p>

  }
  if(!accessToken){
      return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoutes
