// VERIFICA SE TEM ITEM SALVO
let RPMsalvo = localStorage.getItem("ultimoRPM");
let modoSalvo = localStorage.getItem("modoEscuro");

// 1. Primeiro aplica o Modo Escuro ou Claro para preparar o terreno
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️";
}

// 2. Depois recupera o resultado e aplica a cor de fundo certa de acordo com o histórico!
if (RPMsalvo) {
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = RPMsalvo;
    document.querySelector('.container-resultado').style.display = 'block';

    let pulmao = document.getElementById('pulmao');
    pulmao.style.display = 'block';

    // Olha o que estava salvo no texto e chama a função de estilo correspondente
 if (RPMsalvo.includes("✅") || RPMsalvo.includes("🟢")) {
        estiloSaude();
    } else if (RPMsalvo.includes("❌") ) {
        estiloErro();
    } else if (RPMsalvo.includes("🔵")){
        estiloRespiracaoLenta();
    } else if (RPMsalvo.includes("🚨") || RPMsalvo.includes("🔴")) {
        estiloRespiracaoAcelerada();
    }

       // Pega o número puro salvo e reativa o respiro!
    let numeroSalvo = localStorage.getItem("numeroRPMpuro");
    if (numeroSalvo) {
        let tempoRespiro = 60 / Number(numeroSalvo);
        pulmao.style.animation = `pulsar ${tempoRespiro}s infinite ease-in-out`;
    }
}
// Função para conferir a frequência respiratória
function conferirRPM() {
    // Pega o valor do input
    let RPM = document.getElementById('frequencia-respiratoria').value.trim();
    let resultado = document.getElementById('resultado');
    let pulmao = document.getElementById('pulmao');
   
    // Transforma para número para fazer as validações
    let numero = Number(RPM);

    // verefica se  o campo está vazio OU se não for um número válido (como letras ou apenas o sinal de '-')
    if (RPM === "" || isNaN(numero) ) {
        resultado.innerHTML = "Por favor, insira valores válidos para conferir a frequência respiratória! ❌";
        estiloErro();
        pulmao.style.display = 'block';   // aparece o pulmão
        pulmao.style.animation = "none"; // Para o pulmão se der erro
        return;
    }
    
    if (numero <= 0 ) {
        resultado.innerHTML = "Sua frequência respiratória , certamente não esta zero ou menor! ❌"; 
        estiloErro();
       pulmao.style.display = 'block'; 
       pulmao.style.animation = "none";
        return;
    }
    
    // LIMPA O ESTILO DE ERRO CASO TENHA SIDO APLICADO ANTERIORMENTE
    document.body.style.backgroundColor = "";
    resultado.style.color = "";

    // conferir a frequência respitatória e exibir o resultado  
    // 1. abaixo de 12 RPM frequência respiratória lenta
   if (numero < 12) {
        resultado.innerHTML = `Frequência Respiratória = <strong>${numero} RPM</strong> <br> <strong>Bradipneia (frequência respiratória lenta) 🔵!</strong>`;
        estiloRespiracaoLenta();       
    }
    // 2. Entre 12 e 20 RPM frequência respiratória Normal
    else if (numero >= 12 && numero <= 20) {
        resultado.innerHTML = `Frequência Respiratória = <strong>${numero} RPM</strong> <br> <strong>Frequência Respiratória Normal ✅ 🟢 !</strong>`;
        estiloSaude(); 
    }
    // 3. Acima de 20 RPM Frequência respiratória Acelerada 
    else {
        resultado.innerHTML = `Frequência Respiratória = <strong>${numero} RPM</strong> <br> <strong>Taquipneia (Respiração respiratória acelerada)🚨 🔴!</strong>`;
        estiloRespiracaoAcelerada();
    }
    // Faz o pulmão "respirar" de acordo com a frequência respiratória dinamicamente!
    pulmao.style.display = 'block';
    let tempoRespiro = 60 / numero; // Transforma RPM em segundos por respiro
    pulmao.style.animation = `pulsar ${tempoRespiro}s infinite ease-in-out`;

    // A caixinha aparece no resultado
    document.querySelector('.container-resultado').style.display = 'block';

    // Salva o resultado no localStorage
    localStorage.setItem("ultimoRPM", resultado.innerHTML);
    //  Salva o número puro 
    localStorage.setItem("numeroRPMpuro", numero);
}
// funções auxiliares para os estilo de saúde, frequência lenta, frequência acelerada e erro
// função auxiliar para erro 
function estiloErro() {
    let resultado = document.getElementById("resultado");
    let pulmao = document.getElementById("pulmao");  // Chama o pulmão aqui    
        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
        // Foca o cursor no primeiro campo para facilitar a correção
        document.getElementById('frequencia-respiratoria').focus();
}
// função auxiliar para saúde (frequência respiratória normal)
function estiloSaude() {
    let resultado = document.getElementById("resultado");
    let pulmao = document.getElementById("pulmao");  // Chama o pulmão  aqui    
    
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#1a2e1a"; // Fundo verde escuro confortável
        resultado.style.color = "#a5d6a7"; // Verde pastel claro
    } else {
        document.body.style.backgroundColor = "#e8f5e9"; // Fundo verde bem clarinho
        resultado.style.color = "#2e7d32"; // Verde escuro
    } 
    // confeti para comemorar saúde(frequência cardiaca normal)
    confetti({
        particleCount: 150,  // Quantidade de confetes
        spread: 80,          // O quanto eles vão se espalhar para os lados
        origin: { y: 0.6 }   // De onde eles vão sair na tela (0.6 é perto dos botões)
    });

    // A caixinha aparece no resultado
    document.querySelector('.container-resultado').style.display = 'block';
}
// função para frequência lenta
function estiloRespiracaoLenta() {
    let resultado = document.getElementById("resultado");
    let pulmao = document.getElementById("pulmao");  // Chama o pulmão aqui    
    
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#0d233a"; // Azul escuro confortável
        resultado.style.color = "#90caf9"; // Azul claro pastel
    } else {
        document.body.style.backgroundColor = "#e3f2fd"; // Azul bem clarinho
        resultado.style.color = "#1565c0"; // Azul escuro para leitura
    } 
    // A caixinha aparece no resultado
    document.querySelector('.container-resultado').style.display = 'block';
}
// função para frequência acelerada
function estiloRespiracaoAcelerada() {
    let resultado = document.getElementById("resultado");
    let pulmao = document.getElementById("pulmao");  // chama o pulmão aqui
    
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#4a1212"; // Vinho bem mais profundo e vivo
        resultado.style.color = "#ffb3b3"; // Rosa/vermelho bem claro para leitura
    } else {
        document.body.style.backgroundColor = "#ffcdd2"; // Um rosa/vermelho mais forte que o de febre comum
        resultado.style.color = "#b71c1c"; // Vermelho escuro total
    } 
    // A caixinha aparece no resultado
    document.querySelector('.container-resultado').style.display = 'block';
}
// função para limpar
function limpar() {
    let resultado = document.getElementById("resultado");
    let pulmao = document.getElementById("pulmao");
    document.getElementById("frequencia-respiratoria").value = "";
    resultado.innerHTML = "";
    document.body.style.backgroundColor = "";
    resultado.style.color = "";
    localStorage.removeItem("ultimoRPM");
    localStorage.removeItem("numeroRPMpuro");
    document.getElementById('frequencia-respiratoria').focus();
    document.querySelector('.container-resultado').style.display = 'none';
    pulmao.style.display = 'none';
}
// função para modo noturno
function toggleDarkMode() {
    document.body.classList.add("com-transicao");
    document.body.classList.toggle("dark-mode");
    
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");

    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; 
        localStorage.setItem("modoEscuro", "ativado");
        
if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor")) {
            document.body.style.backgroundColor = "#2d1a1a"; 
            resultado.style.color = "#ff8a80"; 
        } else if (resultado.innerText.includes("✅") || resultado.innerText.includes("🟢")) {
            document.body.style.backgroundColor = "#1a2e1a"; 
            resultado.style.color = "#a5d6a7";  
        } else if (resultado.innerText.includes("🔵")) {
            document.body.style.backgroundColor = "#0d233a"; 
            resultado.style.color = "#90caf9"; 
        } else if (resultado.innerText.includes("🚨") || resultado.innerText.includes("🔴")) {
            document.body.style.backgroundColor = "#4a1212"; 
            resultado.style.color = "#ffb3b3"; 
        }
    } else {
        botao.innerText = "🌙"; 
        localStorage.setItem("modoEscuro", "desativado");
        
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor")) {
            document.body.style.backgroundColor = "#ffebee"; 
            resultado.style.color = "#c62828";            
        } else if (resultado.innerText.includes("✅") || resultado.innerText.includes("🟢")) {
            document.body.style.backgroundColor = "#e8f5e9"; 
            resultado.style.color = "#2e7d32"; 
        } else if (resultado.innerText.includes("🔵")) {
            document.body.style.backgroundColor = "#e3f2fd"; 
            resultado.style.color = "#1565c0"; 
        } else if (resultado.innerText.includes("🚨") || resultado.innerText.includes("🔴")) {
            document.body.style.backgroundColor = "#ffcdd2"; 
            resultado.style.color = "#b71c1c"; 
        }
    }
}