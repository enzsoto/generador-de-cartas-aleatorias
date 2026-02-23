// import "bootstrap";
// import "./style.css";
// import "./assets/img/rigo-baby.jpg";
// import "./assets/img/4geeks.ico";

// window.onload = function () {
//write your code here
console.log("Hello Rigo from the console!");
// const randomAction = Math.floor(Math.random() * 3);
// const randomWhat = Math.floor(Math.random() * 2);
// const randomWhen = Math.floor(Math.random() * 4);

//const who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
const pronombres = ['me', 'you', 'him', 'her', 'it', 'us', 'them'];
//const action = ['ate', 'peed', 'crushed', 'broke'];
const adjetivos = ['good', 'bad', 'clean', 'big', 'huge', 'young', 'angry'];
//const what = ['my homework', 'my phone', 'the car'];
const sustantivos = ['racoon', 'jogger', 'man', 'child', 'book', 'woman', 'foot'];
//const when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

const extensiones = ['.cl', '.com', '.io', '.net'];

// let text = document.getElementById('excuse');
// let image = this.document.getElementById('myImage');

for (let i = 0; i < pronombres.length; i++) {

  for (let j = 0; j < adjetivos.length; j++) {

    for (let k = 0; k < sustantivos.length; k++) {

      for (let e = 0; e < extensiones.length; e++) {

         console.log(`${pronombres[i] + adjetivos[j] + sustantivos[k] + extensiones[e]}`);

      }

    }

  }

}


//console.log(generarDominios(pro, adj, sust, tlds));

//text.innerHTML = generarDominios(pronombres, adjetivos, sustantivos);

// function getImage() {

//   switch (who[randomWho]) {
//     case 'The dog':
//       return './assets/img/dog.webp'
//       break;
//     case 'My grandma':
//       return './assets/img/grandma.avif'
//       break;
//     case 'The mailman':
//       return './assets/img/mailman.jpg'
//       break;
//     case 'My bird':
//       return './assets/img/bird.png'
//       break;
//     default:
//       break;
//   }
// }

// image.src = getImage();

//image.src = './assets/img/bird.png';

//console.log(who[randomWho] + action[randomAction] + what[randomWhat] + when[randomWhen]);

//};