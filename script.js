const cepInput = document.getElementById("cep");

cepInput.addEventListener("blur", buscarCep);


function buscarCep() {

    let cep = cepInput.value.replace(/\D/g, "");


    if (cep.length !== 8) {
        alert("Digite um CEP válido.");
        return;
    }


    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())

        .then(data => {

            if (data.erro) {
                alert("CEP não encontrado.");
                return;
            }


            document.getElementById("rua").value = data.logradouro;
            document.getElementById("cidade").value = data.localidade;
            document.getElementById("estado").value = data.uf;

        })


        .catch(() => {
            alert("Erro ao buscar CEP.");
        });

}

const formulario = document.querySelector("form");


formulario.addEventListener("submit", function(event) {

    event.preventDefault();


    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;


    if (nome === "" || email === "" || mensagem === "") {

        alert("Preencha todos os campos antes de enviar.");

        return;
    }


    alert("Mensagem enviada com sucesso!");

    formulario.reset();

});