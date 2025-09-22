import React, { useRef, useState } from 'react';
import './StopWatch.css';

const StopWatch = () => {
    const [time,setTime]=useState(0);
    const [isRuning,setIsRuning]=useState(false);
    const intervelRef=useRef(null);

    const start = () => {
        if(isRuning==false)
        {
            setIsRuning(true);
            intervelRef.current= setInterval(()=>{
                setTime(preTime => preTime+1);
            },50)
        }
    };
    const stop = () =>{
        setIsRuning(false);
        clearInterval(intervelRef.current);
    };
    const reset = () =>{
        stop();
        setTime(0);
    };

    
  return (
    <div className="div1">
        <h1 className="h1">Hi ! everyone ^^_^^</h1>
        <p className="p">This is my small and cute stop watch . Can you see it ?</p>
        <h2 className="tic">
            {Math.floor(time/3600)
            .toString()
            .padStart(2,"0")
            }
            :
            {Math.floor((time%3600)/60)
            .toString()
            .padStart(2,"0")
            }
            :
            {(time%60).toString().padStart(2,"0")}
        </h2>
        <div className="div2">
            {!isRuning ? ( <button className="btn1" onClick={start}>Start</button>)
            :
            <>
                <button className="btn2" onClick={stop}>Stop</button>
                <button className="btn3" onClick={reset}>Reset</button>
            </>
            }
           
            
        </div>
    </div>
  )
}

export default StopWatch
