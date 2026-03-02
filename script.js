
let numSec = Math.floor(Math.random()*100)+1;
console.log(numSec);

let acerto = document.getElementById("acerto");
let erro = document.getElementById("erro");
let carregando = document.getElementById("carregando")
let jogoAtivo = true;
let tentativas = 0;
let gameOver = document.getElementById("gameOver");
let limite = 6;
function start()
{
  if (!jogoAtivo) return;
  document.getElementById("batata").innerText= "aguardando resultado....";
  document.getElementById("eita").src ="https://media1.tenor.com/m/yoWKDGk7RTMAAAAC/spider-man.gif";
  carregando.currentTime=0;
  carregando.play()

  setTimeout(vericarResultado,5005);

}
function reset(){
  window.location.reload();
}

function vericarResultado() 
{
    let palpite = parseInt(document.getElementById("chute").value);
    
  if(numSec == palpite ){

    let palavraTentativa = tentativas >0? 'tentativas' : 'tentativa';
     document.getElementById("batata").innerText = `Acertou bb! Você precisou de ${tentativas} ${palavraTentativa}!`;
    document.getElementById("eita").src ="https://media1.tenor.com/m/b8y0n7KJ91gAAAAC/lone-wolf-alpha-male-core-sigma.gif";
    acerto.currentTime = 0;
    acerto.play();
    jogoAtivo= false;

  } if(tentativas >= limite){
      document.getElementById("batata").innerText="game over!!!!! , chora que passa";
      document.getElementById ("eita").src= "https://jogoveio.com.br/wp-content/uploads/2017/08/separation-anxiety-004.jpg"
      gameOver.currentTime=0;
      gameOver.play();
      jogoAtivo=  false;

}else{
    
    tentativas++; 
    let dica = palpite > numSec ? "MENOR" : "MAIOR";
    document.getElementById("batata").innerText = `Errou! O número é ${dica} que ${palpite}. Tentativa: ${tentativas}`;
    
    document.getElementById("eita").src ="https://media1.tenor.com/m/JRJPU6H35PwAAAAd/spider-man-spider-man-web-of-shadows.gif";
    erro.currentTime = 0;
    erro.play();

  }
}

