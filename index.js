/*console.log("Eco");
var sonoUnInt = 10;
console.log("Ecco il mio lavoro", sonoUnInt);
sonoUnInt =   4 + "A" 

numeroo = 13

console.log("ecco il mio valore", sonoUnInt, numeroo );  //VARIABILE CAMBIA tipo
*/ 


const express = require('express')  //require cerca dentro nodemodules la cartella express(Sarebbe un import su java)
const app = express() //istanzio classe express
const port = 3000  //porta del nostro socket

app.get('/', (req, res) => {  //request,response  ossia richiesta e risposta http(accedo dentro al protocollo htpp)
  res.send('bella fikaa')
})

app.listen(port, () => {  //fa while true, si mette in ascolto di qualcuno che fa chiamate http a questa porta(port)
  console.log(`Example app listening on port ${port}`)
})


//Scegliere una delle librerie, expressjs 