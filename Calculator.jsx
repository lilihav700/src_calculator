import React from 'react'
import { useState } from 'react'

function Calculator() {
    const [num1, setnum1] = useState('');
     const [num2, setnum2] = useState('');
      const [operator, setoperator] = useState("+");
       const [result, setResult] = useState(null);

       const calculato=()=>{
        const a=parseFloat(num1);
        const b=parseFloat(num2);
        if (isNaN(a) || isNaN(b)) {
      setResult("عدد معتبر وارد کنید");
      return;
    }
        let res;
        switch (operator) {
            case "+":
               res= (a+b)
                break;
                case "-":
               res= (a-b)
                break;
                case "*":
               res= (a*b)
                break;
               
               case "/":
        res = b !== 0 ? a / b : "تقسیم بر صفر مجاز نیست";
        break;
      default:
        res = "عملگر نامعتبر";
    }
    setResult(res);
  };


  return (
    <div>
        <input
        value={num1}
        onChange={(e)=>setnum1(e.target.value)}/>
        <br />
          <input
           value={num2}
        onChange={(e)=>setnum2(e.target.value)}/>
        <select value={operator} onChange={(e)=>setoperator(e.target.value)}>
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
           
        </select>

        <button onClick={calculato}> محاسبه</button>
        {result !== null && (<div>{result}</div>)}
    </div>
  )
}

export default Calculator