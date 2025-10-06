
import { createContext, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const Mycontext=createContext()
const Myprovider=(props)=>{
    const[stage,setstage]=useState(1);
     const[players,setplayer]=useState([]);
      const[result,setresult]=useState("");

      const addplayerhandler=(name)=>{
        setplayer(prevState=>([
            ...prevState,
            name
        ]))
      }
      const removeplayerhandler=(idx)=>{
        let newarray=[...players];
        newarray.splice(idx,1)

        setplayer(newarray)
      }
      const nexthandler=()=>{
        if(players.length<2){
          toast.error("You need more than one player",{
            position:"top-left",
            autoClose:5000,

          })
          
        }
        else{
            setstage(2);
          }
      }

      const generateloser=()=>{
        let result=players[Math.floor(Math.random()*players.length)]
        setresult(result)
      }
      const resetgamehandler=()=>{
        setstage(1)
        setplayer([])
        setresult('')
      }
  return <>
  
 <Mycontext.Provider value={{
    //state
    stage:stage,
    players:players,
    result:result,
    addPlayer:addplayerhandler,
    removeplayer:removeplayerhandler,
next:nexthandler,
generateloser:generateloser,
resername:resetgamehandler
 }
 }>
{
props.children
}  
 </Mycontext.Provider>
 <ToastContainer />
  </>
};
export  {Mycontext, Myprovider};