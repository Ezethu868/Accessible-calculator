function calculate(){

    let num1=Number(document.getElementById("num1").value);
    let num2=Number(document.getElementById("num2").value);
    
    let output=document.getElementById("output");

    if(isNaN(num1) || isNaN(num2)){
        output="please enter valid numbers";
    }
    if(num2===0){
        output.innerHTML="cannot divide by zero";
    }

    //calculations
    let sum=num1+num2;
    let difference=num1-num2;
    let product=num1*num2;
    let quotient=num1/num2;

    //display results

    output.innerHTML=
    "sum: " + sum + "<br>" +
    "difference: " + difference + "<br>" +
    "product: " + product + "<br>" +
    "quotient: " + quotient;
}