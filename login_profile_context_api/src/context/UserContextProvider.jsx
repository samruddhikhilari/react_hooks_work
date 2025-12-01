import { useState } from "react";
import UserContext from "./UserContext.js";

const UserContextProvider = (props) =>{

    const [data, setData] = useState({});
    return (
        <UserContext.Provider value={{data,setData}}>
            {props.children}
        </UserContext.Provider>
    )
}

export default UserContextProvider;