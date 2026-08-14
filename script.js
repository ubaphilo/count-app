let increseBtn = document.getElementById('increseBtn')
let resetBtn =document.getElementById('resetBtn')
let decreseBtn = document.getElementById('decreseBtn')
let countLabel =document.getElementById('countLabel')
let multiplyBtn = document.getElementById('multiplyBtn')
let inputvalUe = document.getElementById("value");

let count = 0
countLabel.textContent = count
let value;


increseBtn.onclick = function(){
    count++
    countLabel.textContent = count

}
resetBtn.onclick = function(){
    count=0
    countLabel.textContent = count
}

decreseBtn.onclick = function(){
    count--
    countLabel.textContent = count
    
}

multiplyBtn.onclick = function(){
    value = inputvalUe.value
    value = Number(value)

    count = count * value
    countLabel.textContent = count

}

