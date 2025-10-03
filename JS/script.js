// FUNCIONALIDADE DO BOTAO MOSTRAR MAIS
const mostrarMaisBtn = document.getElementById('mostrarMais');
const textoAdicional = document.getElementById('textoAdicional');

mostrarMaisBtn.addEventListener('click', function (){
    if (textoAdicional.style.display == 'none') {
        textoAdicional.style.display = 'block';
        mostrarMaisBtn.textContent = 'Mostrar menos';
    } else {
    textoAdicional.style.display = 'none';
    mostrarMaisBtn.textContent = 'Mostrar Mais';
    }
});

// FUNCIONALIDADE DOS BOTOES DE DETALHES

const botoesDeDetalhes = document.querySelectorAll('.detalhes');
botoesDeDetalhes.forEach(function(btn){
    btn.addEventListener('click', function (){
        alert('Detalhes do projeto em breve!');
    });
});

//

const formContato = document.getElementById ("formContato");
formContato.addEventListener('submit', function(event){
    event.preventDefault();
    alert ("Obrigado por entrar em contato! responderei o mais rapido possível");
    formContato.reset();
});


