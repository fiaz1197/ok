import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { useContext } from 'react';
import { Mycontext } from './context/Myprovider';
import StageOne from './components/StageOne';
import StageTwo from './components/Stagetwo';


const App=()=>{
  const context=useContext(Mycontext)
  return <>
  <div className="wrapper">
    <div className="center-wrapper">
      <h1>Who pays the Bill?</h1>
      {
        context.stage===1 ? <StageOne /> : <StageTwo />
      }
    </div>
  </div>
  
  </>
};

export default App;