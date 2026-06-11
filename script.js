// ==========================================================================
// 1. GERENCIAMENTO DO PWA (INSTALAÇÃO BRINDADA & SERVICE WORKER)
// ==========================================================================
let deferredPrompt = null;
const btnInstalar = document.getElementById('btn-instalar');

// Captura imediata do evento para evitar que passe direto
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (btnInstalar) {
        btnInstalar.style.display = 'inline-block';
    }
});

if (btnInstalar) {
    btnInstalar.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`Escolha do usuário quanto à instalação: ${outcome}`);
        
        deferredPrompt = null;
        btnInstalar.style.display = 'none';
    });
}

window.addEventListener('appinstalled', () => {
    console.log('Diário de Bordo instalado com sucesso!');
    if (btnInstalar) btnInstalar.style.display = 'none';
});

// Registro do Service Worker de forma limpa no load
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js')
            .then(() => console.log('Service Worker do Diário ativo e monitorando cache!'))
            .catch((err) => console.error('Erro ao registrar SW:', err));
    });
}

// ==========================================================================
// 2. LÓGICA DO DIÁRIO DE BORDO (LOCALSTORAGE & DOM)
// ==========================================================================
const diarioForm = document.getElementById('diario-form');
const txtTitulo = document.getElementById('txt-titulo');
const txtData = document.getElementById('txt-data');
const txtDescricao = document.getElementById('txt-descricao');
const historicoList = document.getElementById('historico-list');
const totalRegistros = document.getElementById('total-registros');

let entradas = JSON.parse(localStorage.getItem('diario_entradas')) || [];

function salvarEAtualizar() {
    localStorage.setItem('diario_entradas', JSON.stringify(entradas));
    renderizarEntradas();
}

function renderizarEntradas() {
    if (!historicoList) return;
    historicoList.innerHTML = '';
    if (totalRegistros) totalRegistros.textContent = entradas.length;

    // Exibe em ordem decrescente (mais recentes no topo)
    [...entradas].reverse().forEach((entrada, indexInvertido) => {
        const indexReal = entradas.length - 1 - indexInvertido;
        const dataFormatada = entrada.data.split('-').reverse().join('/');

        const item = document.createElement('div');
        item.classList.add('entrada-item');
        item.innerHTML = `
            <div class="entrada-header">
                <h3>${entrada.titulo}</h3>
                <span class="entrada-data">⚓ ${dataFormatada}</span>
            </div>
            <p class="entrada-desc">${entrada.descricao}</p>
            <div style="text-align: right; margin-top: 0.5rem;">
                <button class="btn-delete" data-index="${indexReal}">Excluir Registro</button>
            </div>
        `;

        item.querySelector('.btn-delete').addEventListener('click', () => {
            if (confirm('Deseja realmente apagar este registro de bordo?')) {
                entradas.splice(indexReal, 1);
                salvarEAtualizar();
            }
        });

        historicoList.appendChild(item);
    });
}

if (diarioForm) {
    diarioForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const novaEntrada = {
            titulo: txtTitulo.value.trim(),
            data: txtData.value,
            descricao: txtDescricao.value.trim()
        };

        entradas.push(novaEntrada);
        salvarEAtualizar();
        diarioForm.reset();
        
        // Mantém a data de hoje preenchida por usabilidade
        txtData.value = new Date().toISOString().split('T')[0];
        if (txtTitulo) txtTitulo.focus();
    });
}

// Data atual padrão na abertura
if (txtData) {
    txtData.value = new Date().toISOString().split('T')[0];
}

renderizarEntradas();