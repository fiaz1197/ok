
import { useContext } from "react";
import { Mycontext } from "../context/Myprovider";
const StageTwo=()=>{
  const context=useContext(Mycontext)
  return <>
  <div className="result_wrapper">
    <h3>The loser is</h3>
    {context.generateloser()}
    {context.result}
  </div>
  <div className="action_button" onClick={()=>context.resername()}>
    Start Over
  </div>
  <div className="action_button btn_2" onClick={()=>context.generateloser()}>
    Get new Loser
  </div>
  </>
};
export default StageTwo;