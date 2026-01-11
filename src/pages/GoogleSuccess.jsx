import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setTokenAfterOAuth } from "../features/auth/authSlice";


const GoogleSuccess =()=>{
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(()=>{
        const params = new URLSearchParams(window.location.search);
        const access = params.get('access');
        const refresh = params.get('refresh');
        const name = params.get('userName');
        const image = params.get('userImage')
        console.log("name--",name)
        console.log("image--",image)
        if(access){
            dispatch(setTokenAfterOAuth({access,refresh,user:{name,image}}))
            navigate("/dashboard",{replace:true});
        }
        else{
            navigate('/login')
        }

    },[dispatch,navigate])

    return <p>Logging you in ...</p>

}




export default GoogleSuccess;