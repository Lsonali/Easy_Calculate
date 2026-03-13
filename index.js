var num1 = document.getElementById("fst");
var num2 = document.getElementById("sec");
console.log(num1);
var addBtn = document.getElementById("add");
var subBtn = document.getElementById("sub");
var mulBtn = document.getElementById("mul");
var divBtn = document.getElementById("div");
var avgBtn = document.getElementById("avg");
var perBtn = document.getElementById("per");
var printResult = document.getElementById("result");
function AddNumber() {
    var a = parseFloat(num1.value);
    var b = parseFloat(num2.value);
    var result = a + b;
    printResult.textContent = result.toString();
}
addBtn.addEventListener("click", AddNumber);
function SubNumber() {
    var a = parseFloat(num1.value);
    var b = parseFloat(num2.value);
    var result = a - b;
    printResult.textContent = result.toString();
}
subBtn.addEventListener("click", SubNumber);
function MulNumber() {
    var a = parseFloat(num1.value);
    var b = parseFloat(num2.value);
    var result = a * b;
    printResult.textContent = result.toString();
}
mulBtn.addEventListener("click", MulNumber);
function DivNumber() {
    var a = parseFloat(num1.value);
    var b = parseFloat(num2.value);
    var result = a / b;
    printResult.textContent = result.toString();
}
divBtn.addEventListener("click", DivNumber);
function Avg() {
    var a = parseFloat(num1.value);
    var b = parseFloat(num2.value);
    var sum = a + b;
    var result = sum / 2;
    printResult.textContent = result.toString();
}
avgBtn.addEventListener("click", Avg);
// function percentage(){
//     let a=parseFloat(num1.value)
//     let b=parseFloat(num2.value)
//     let result =a+b
//     printResult.textContent=result.toString()
// }
// perBtn.addEventListener("click",percentage)
