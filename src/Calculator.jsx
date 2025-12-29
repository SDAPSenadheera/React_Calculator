import React,{useState} from "react";

function Calculator(){
    const [display, setDisplay] = useState("");
    const [answer, setAnswer] = useState("");

    function dlt(){
        setDisplay(d => d.slice(0,-1));
    }

    function allClear(){
        setDisplay("");
        setAnswer("");
    }

    function dsply(value){
        setDisplay(n => n+value);
    }

    function calculate(){
        try{
            setAnswer(eval(display).toFixed(2));
        }
        catch{
            setAnswer("ERROR!!!");
        }
    }

    return(
        <div className="container">
            <div className="d">
                <div className="display">{display}</div>
                <div className="answer">{answer}</div>
            </div>
            <div className="btns">
                <button className="n" onClick={dlt}>DEL</button>
                <button className="n" onClick={dlt}>DEL</button>
                <button className="ac" onClick={allClear}>AC</button>
                <button className="del" onClick={dlt}>DEL</button>

                <button className="num" onClick={()=>dsply("7")}>7</button>
                <button className="num" onClick={()=>dsply("8")}>8</button>
                <button className="num" onClick={()=>dsply("9")}>9</button>
                <button className="op" onClick={()=>dsply("*")}>×</button>

                <button className="num" onClick={()=>dsply("4")}>4</button>
                <button className="num" onClick={()=>dsply("5")}>5</button>
                <button className="num" onClick={()=>dsply("6")}>6</button>
                <button className="op" onClick={()=>dsply("/")}>÷</button>

                <button className="num" onClick={()=>dsply("1")}>1</button>
                <button className="num" onClick={()=>dsply("2")}>2</button>
                <button className="num" onClick={()=>dsply("3")}>3</button>
                <button className="op" onClick={()=>dsply("-")}>−</button>

                <button className="num" onClick={()=>dsply("0")}>0</button>
                <button className="num" onClick={()=>dsply(".")}>.</button>
                <button className="op" onClick={calculate}>=</button>
                <button className="op" onClick={()=>dsply("+")}>+</button>
            </div>

        </div>
    );
}

export default Calculator