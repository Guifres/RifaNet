function enviar() {
    const nome = document.getElementById('nome').value
    const telefone = document.getElementById('telefone').value
    function gerarNumeroAleatorio(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }
    const Numeros = gerarNumeroAleatorio(0, 3)

    

    let dados = JSON.parse(localStorage.getItem('dados')) || []
    dados.push({nome, telefone, Numeros})

    if (Numeros === dados[Numeros]) {
        console.log('erro')
    }
    localStorage.setItem('dados', JSON.stringify(dados))
    console.log('Dados salvos: ', dados)
    document.getElementById('nome').value = ''
    document.getElementById('telefone').value = ''

}


