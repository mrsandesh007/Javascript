let display = document.getElementById("display");

function press(value){
    if(value === "="){
        display.value = eval(display.value);
    } else {
        display.value += value;
    }
}

function clearDisplay(){
    display.value = "";
}
