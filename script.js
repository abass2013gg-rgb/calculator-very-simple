function calculat(){
    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)
    let oper = String(document.getElementById("oper").value)
    let result = document.getElementById("result")
    let res = 0
    if(oper == "+"){
        res = num1 + num2
        result.textContent = "Result : " + res
    }
    else if(oper == "-"){
        res = num1 - num2
        result.textContent = "Result : " + res
    }
    else if(oper == "*"){
        res = num1 * num2
        result.textContent = "Result : " + res
    }
    else if(oper == "/"){
            res = num1 / num2
            result.textContent = "Result : " + res
    }
    else if(oper == "%"){
        res = num1 % num2
        result.textContent = "Result : " + res
    }
    else {
    result.textContent = "Pls Enter one of them(+,-,%,/,*)"
    }
}
