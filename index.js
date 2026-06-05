
let sayi = 0;

const sayiElement = document.getElementById("count")
function güncelsayi(){
    sayiElement.innerHTML = sayi;
}

function yaz(){
if(sayi < 100){
    sayi ++
}
    güncelsayi()
}
console.log(yaz)

function az(){
    if(sayi > -100){
        sayi--
    } else {
        alert("sınır")
    }
    güncelsayi()
}

//if(yaz > 100){
//if(az > 0){