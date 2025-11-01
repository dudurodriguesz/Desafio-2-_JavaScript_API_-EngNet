// Dentro de meu_script.js
const urluf = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome'

const municip = document.getElementById('mun')

const uf = document.getElementById('uf')

uf.addEventListener('change', listamun)

window.addEventListener('load', carregauf)

async function  carregauf(){

    
    const request = await fetch(urluf);
    const response = await request.json();

    const opcoes = document.createElement('optgroup')
    opcoes.setAttribute('label','Unidades Federativas')

    response.forEach(function(estado){

    opcoes.innerHTML += `<option value="${estado.id}">${estado.nome}</option>`

    });

    uf.append(opcoes)    
}

async function listamun (){

    const urlmun = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados/'+uf.value+'/municipios'

    const request = await fetch(urlmun);
    const response = await request.json();

    let topicos = '' ;

    
    
   response.forEach(function(muni){
        topicos += '<li>'+muni.nome+'</li>'

   });

    municip.innerHTML = topicos
}


    