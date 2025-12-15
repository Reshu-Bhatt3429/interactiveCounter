

const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById('minus');
const input = document.getElementById("value");
const resetBtn = document.getElementById("reset")


function flashColor(color){
input.style.color = color;

setTimeout( () => {
    input.style.color = "black";
    
}, 200)
}



plusBtn.addEventListener("click", () => {
    input.value =   Number(input.value) + 1; 
    flashColor("green");
});

minusBtn.addEventListener("click", () => {
    input.value = Number(input.value) - 1;
    flashColor("red");
})

resetBtn.addEventListener('click', () => {
    input.value = 0;
})


