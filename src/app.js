import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

let who = ["Un ornitorrinco ", "El médico ", "Mi mascota ", "La serpiente "];
let action = ["voló ", "construyó ", "canalizó ", "trituró "];
let elQue = ["mi mochila ", "una autopista ", "una paloma ", "un cerebro "];
let cuando = ["mientras corría en el parque :v", "al anocher :v", "en el cementerio :V", "en la zona del silencio :v"];

const generadorExcusas = () => {
  let excusas = [];

  for (let iw = 0; iw < who.length; iw++) {
    const whoIs = who[iw];
    for (let ia = 0; ia < action.length; ia++) {
      const actionTo = action[ia];
      for (let ie = 0; ie < elQue.length; ie++) {
        const doWhat = elQue[ie];
        for (let ic = 0; ic < cuando.length; ic++) {
          const when = cuando[ic];

          let combination = whoIs + actionTo + doWhat + when;
          console.log(combination)

          excusas.push(combination);

        }
      }
    }
  }

  let randomIndex = Math.floor(Math.random() * excusas.length);
  return excusas[randomIndex];

};

window.onload = function () {
  //write your code here
  document.querySelector("#excuse").innerHTML = generadorExcusas();
  console.log("Hello Rigo from the console!");};

generadorExcusas();
