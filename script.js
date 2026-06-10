
function multi() {
    let num = document.getElementById("number").value;
    let result = document.getElementById("result");

    result = "";


    for (let i = 1; i <=10; i++) {
        result= result + num + " X " + i  + " = " + ( num*i) + "<br>";
        
    }

document.getElementById("result").innerHTML=result;

}