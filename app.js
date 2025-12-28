let listaDeNúmerosSorteados = []
let numeroLimite  = 10
let numeroSecreto = gerarNumeroAleatório();
console.log (numeroSecreto)
let tentativas = 1
//texto do titulo e parágrafo
function exibirTextoNaTela(tag, texto) { 
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
function exibirMensagemInicial () {
   exibirTextoNaTela('h1', 'jogo do Numero Secreto');
   exibirTextoNaTela('p', 'Escolha um número de 1 a 10');
}
exibirMensagemInicial ();
//função do botão chute
function verificarChute() {
    let chute = document.querySelector('input').value;
 
    if (chute == numeroSecreto) {
  let palavraTentativa = tentativas >1? 'tentativas' : 'tentativa'  
   exibirTextoNaTela ('h1', 'Parabéns');
    exibirTextoNaTela ('p',`Acertou` );
 document.getElementById ('reiniciar').removeAttribute ('disabled');
} else { 
   tentativas ++;
    exibirTextoNaTela ('h1', 'Errou mano...');
    if (chute < numeroSecreto) {
    exibirTextoNaTela ('p', 'é mais que isso.');
 } else {
    exibirTextoNaTela ('p', 'é menos que isso.');
}
 }
 }
//gerar número aleatório
function gerarNumeroAleatório () {
   let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
  let quantidadeDeElementosNaLista = listaDeNúmerosSorteados.length;
  if (quantidadeDeElementosNaLista == numeroLimite) {
   listaDeNúmerosSorteados = [];
  }
   if (listaDeNúmerosSorteados.includes (numeroEscolhido)) {
     return gerarNumeroAleatório();
   }
   else { 
    listaDeNúmerosSorteados.push (numeroEscolhido);
    console.log(listaDeNúmerosSorteados)
      return numeroEscolhido;
   }
}
function limparCampo () {
   chute = document.querySelector('input')
  chute.value = ''; 
}
function reiniciarJogoBt() {
  numeroSecreto = gerarNumeroAleatório();
  limparCampo();
tentativas = 1;
exibirMensagemInicial();
document.getElementById('reiniciar').setAttribute('disabled, true')
}