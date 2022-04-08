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
  res.send('ooooo')
})
app.get('/prodotto/:codiceprodotto', (req, res) => {   //dopo i due punti la url è codice prodotto, perciò se su url google scrivo prodotto/aaaa o prodotto/bb da stesso risultato
  res.send('ciaoaaa' +req.params.codiceprodotto);    // con req.params.c  mi compare a schermo dopo il 'ciao' il "codiceprodotto" che l utente abrà scritto nella url
})
app.get('/prodotto/computer', (req, res) => {  // devo cercare prodottto/cmputer su url per trovare quel risultato
  res.send('che fai? ')
})



app.listen(port, () => {  //fa while true, si mette in ascolto di qualcuno che fa chiamate http a questa porta(port)
  console.log(`Example app listening on port ${port}`)
})


//Scegliere una delle librerie, expressjs 