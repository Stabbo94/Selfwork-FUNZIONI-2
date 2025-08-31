let numero = Number(prompt('Inserisci il numero fino a cui contare'));

function listanumerica(n){
  for(i=1; i<= numero; i++){
    if (i % 15 === 0) {
      console.log('fizzBuzz');
    } else if (i % 3 === 0) {
      console.log('Fizz');
    } else if (i % 5 === 0) {
      console.log('Buzz');
    } else {
      console.log(i);
      
    }
    
  }
  
}

let n = numero;
listanumerica(n);

















