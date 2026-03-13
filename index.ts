const num1=document.getElementById("fst") as HTMLInputElement
const num2=document.getElementById("sec") as HTMLInputElement
console.log(num1)

const addBtn=document.getElementById("add") as HTMLButtonElement
const subBtn=document.getElementById("sub") as HTMLButtonElement
const mulBtn=document.getElementById("mul") as HTMLButtonElement
const divBtn=document.getElementById("div") as HTMLButtonElement
const avgBtn=document.getElementById("avg") as HTMLButtonElement
const printResult=document.getElementById("result") as HTMLOutputElement
  
function AddNumber(){
    let a=parseFloat(num1.value)
    let b=parseFloat(num2.value)
    let result =a+b
    printResult.textContent=result.toString()
}
addBtn.addEventListener("click",AddNumber)

function SubNumber(){
    let a=parseFloat(num1.value)
    let b=parseFloat(num2.value)
    let result =a-b
    printResult.textContent=result.toString()
}
subBtn.addEventListener("click",SubNumber)

function MulNumber(){
    let a=parseFloat(num1.value)
    let b=parseFloat(num2.value)
    let result =a*b
    printResult.textContent=result.toString()
}
mulBtn.addEventListener("click",MulNumber)

function DivNumber(){
    let a=parseFloat(num1.value)
    let b=parseFloat(num2.value)
    let result=a/b
    printResult.textContent=result.toString() 
}
divBtn.addEventListener("click",DivNumber)

function Avg(){
    let a=parseFloat(num1.value)
    let b=parseFloat(num2.value)
    let sum =a+b
    let result=sum/2
    printResult.textContent=result.toString()
}
avgBtn.addEventListener("click",Avg)
