// Carrinho de compras
let carrinho = [];

// Função para adicionar ao carrinho
function adicionarAoCarrinho(produto) {
    carrinho.push(produto);
    alert(produto + ' adicionado ao carrinho!');
    console.log('Carrinho:', carrinho);
}

// Adicionar listeners aos botões de compra
document.addEventListener('DOMContentLoaded', function() {
    const botoesCompra = document.querySelectorAll('.btn-comprar');
    
    botoesCompra.forEach((botao, index) => {
        botao.addEventListener('click', function() {
            const nomeProduto = this.parentElement.querySelector('h3').textContent;
            adicionarAoCarrinho(nomeProduto);
        });
    });

    // Botão "Começar a Comprar"
    const botaoPrimario = document.querySelector('.btn-primary');
    if (botaoPrimario) {
        botaoPrimario.addEventListener('click', function() {
            document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Formulário de contato
    const formulario = document.querySelector('.formulario');
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Obrigado pela mensagem! Entraremos em contato em breve.');
            this.reset();
        });
    }

    // Efeito de scroll suave para links de navegação
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Função para exibir carrinho
function exibirCarrinho() {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
    } else {
        alert('Itens no carrinho:\n' + carrinho.join('\n'));
    }
}

// Função para limpar carrinho
function limparCarrinho() {
    carrinho = [];
    alert('Carrinho limpo!');
}
