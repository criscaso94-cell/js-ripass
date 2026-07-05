
function somma(x,y){
if(x+y===50){
    return true;
   
}
else if(x===50||y===50){
    return true;
    
}
else{return false}
}

function modifyStringa(stringa,posizione){
    let arrayDiLettere= stringa.split("")
        arrayDiLettere.splice(posizione,4)
       return arrayDiLettere.join("")
    
}

function controllaRange(x,y){
    if(x>=40 && x<=60 && y>=40 && y <=60 || x>=70 && x<=100 && y>=70 && y <=100 ){
        return true
    }
    else return false
}

function controllaNome(citta){
    if(citta.startsWith("Los")|| citta.startsWith("New")){
        return citta;
    }
    else return false
}

function calcoloArray(array){
    let x=0
    for(let i=0;i<array.length;i++){
        let short=array[i]
        x=x+short
    }
    return x
}

function controllaNumeri(arrayNumeri){
    if(arrayNumeri.includes(1)||arrayNumeri.includes(3)){
        return false;
    }
    else{return true}
}

function angoli(gradi){

if(gradi < 90){
    return "Angolo acuto";
}
else if(gradi >90 && gradi < 180 ){
    return "Angolo ottuso";
}
else if(gradi=== 90){
    return "Angolo retto";
}
if(gradi===90){
    return "Angolo piatto";
}
}

function acronimo(frase){
let arrayDiLettere = frase.split(" ");
let acronimo=" "
for (let i = 0; i < arrayDiLettere.length; i++) {
    let parola = arrayDiLettere[i];
    acronimo=acronimo+parola.charAt(0)
}
return acronimo.toUpperCase()
}
console.log(acronimo("Fabbriche Italiane Automobilistiche Torino"))