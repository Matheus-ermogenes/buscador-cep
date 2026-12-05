
const campoCep = document.getElementById('cep');
const Buscar = document.getElementById('buscar');
const resultado = document.getElementById('resultado');

async function buscarCEP() {



const cep = campoCep.value.replace(/\D/g, '');

if (cep.length !== 8) {
    resultado.innerHTML = 'Digite um CEP válido com 8 números!';
    return;
}


    const resposta = await fetch(
        `https://viacep.com.br/ws/${cep}/json/`
    );

    const dados = await resposta.json();

    if (dados.erro) {
        resultado.innerHTML = 'CEP não encontrado!';
        return;
    }

    resultado.innerHTML = `
        <h2>Endereço encontrado!</h2>

        <p><strong>CEP:</strong> ${dados.cep}</p>
        <p><strong>Rua:</strong> ${dados.logradouro}</p>
        <p><strong>Bairro:</strong> ${dados.bairro}</p>
        <p><strong>Cidade:</strong> ${dados.localidade}</p>
        <p><strong>Estado:</strong> ${dados.uf}</p>
    `;
}

Buscar.addEventListener('click', buscarCEP);
