const experiencias = [
    {
        id: 1,
        cargo: "Machine Operator",
        empresa: "Siemens Gamesa Renewable Energy",
        periodo: "Out/2021 - Fev/2025",
        categoria: "Produção",
        descricao: "Operação e monitorização de máquinas, manutenção preventiva e controlo de qualidade."
    },
    {
        id: 2,
        cargo: "Administrative Coordinator",
        empresa: "LSI/IBM - Goiânia",
        periodo: "Julho/2011",
        categoria: "Administrativa",
        descricao: "Coordenação administrativa, atendimento ao público e rotinas de escritório."
    },
    {
        id: 3,
        cargo: "Rare Works Restorer",
        empresa: "UnB/CEDOC",
        periodo: "Mai/2007 - Set/2008",
        categoria: "Artes",
        descricao: "Restauro de obras raras e preservação de documentos históricos."
    },
    {
        id: 4,
        cargo: "Diagramming & Photography Assistant",
        empresa: "SINTFUB",
        periodo: "Fev/2003 - Ago/2003",
        categoria: "Artes",
        descricao: "Planeamento e execução de distribuição de artigos e fotos em jornais."
    }
];

function renderizarExperiencias(dados) {
    const container = document.getElementById('lista-experiencia');
    const estadoVazio = document.getElementById('estado-vazio');

  
    if (!container) return;

    container.innerHTML = "";

    if (dados.length === 0) {
        estadoVazio.style.display = "block";
        return;
    } else {
        estadoVazio.style.display = "none";
    }

    dados.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
            <h3>${item.cargo}</h3>
            <p><strong>${item.empresa}</strong></p>
            <p><small>${item.periodo} | Categoria: ${item.categoria}</small></p>
            <p>${item.descricao}</p>
        `;
        container.appendChild(card);
    });
}

function filtrar(categoria) {
    if (categoria === 'Todos') {
        renderizarExperiencias(experiencias);
    } else {
        const filtrados = experiencias.filter(exp => exp.categoria === categoria);
        renderizarExperiencias(filtrados);
    }
}

function validarFormulario(event) {
    event.preventDefault(); 

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const feedback = document.getElementById('feedback-msg');

    if (nome.trim().length < 3) {
        feedback.innerText = "Erro: O nome deve ter pelo menos 3 caracteres.";
        feedback.style.color = "red";
        return;
    }

    if (!email.includes('@')) {
        feedback.innerText = "Erro: Por favor, insira um e-mail válido.";
        feedback.style.color = "red";
        return;
    }

    feedback.innerText = "Obrigado, " + nome + "! Mensagem enviada com sucesso (Simulado).";
    feedback.style.color = "green";
    
    document.getElementById('form-contacto').reset();
}

document.addEventListener('DOMContentLoaded', () => {
    
    renderizarExperiencias(experiencias);
});