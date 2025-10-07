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

fetchRepositorios();

 function fetchRepositorios () {
    const url = 'https://api.github.com/users/joaovdscostal/repos';

    fetch(url)
      .then((response) => response.json())
      .then(function (repositorios) {
          const repolist =  document.getElementById ("repositorio-list");

          repositorios.forEach((repositorio) =>{
            const elementoMontado = `<div class="projeto-git"><div><b>${repositorio.name}</b><br>${repositorio.description ?? 'sem descrição'}</div><div class="botao-acesso "><a href="${repositorio.html_url}" class="button"> Acessar </a></div></div`;

            repolist.innerHTML += elementoMontado
        });
    })
    .catch((err) => console.error(err)); 
    
}



