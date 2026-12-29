comando console json para tirar o blur
3 de dezembro de 2026
Para remover o efeito de desfoque (blur) de uma página usando o Console do navegador (JavaScript), você pode rodar um script que percorre todos os elementos da tela e limpa a propriedade CSS filter.
Aperte F12 (ou clique com o botão direito na página > Inspecionar), vá até a aba Console, cole o código abaixo e aperte Enter:
javascript
document.querySelectorAll('*').forEach(el => {
  const style = window.getComputedStyle(el);
  if (style.filter && style.filter.includes('blur')) {
    el.style.setProperty('filter', 'none', 'important');
  }
  if (style.backdropFilter && style.backdropFilter.includes('blur')) {
    el.style.setProperty('backdrop-filter', 'none', 'important');
  }
});
Use o código com cuidado.

Caso o blur volte ou haja um bloqueio na tela

Muitos sites colocam uma camada invisível (modal ou overlay) por cima do conteúdo junto com o desfoque. Se o texto continuar ilegível ou não der para rolar a página, tente estes ajustes:
• Remover bloqueio de rolagem (scroll): Se a barra de rolagem estiver travada, cole este comando no console para liberar a página.
javascript
document.body.style.setProperty('overflow', 'auto', 'important');
document.documentElement.style.setProperty('overflow', 'auto', 'important');
Use o código com cuidado.
• Nota sobre "JSON": O console do navegador executa comandos em JavaScript, e não em JSON (que é apenas um formato de texto para dados). Por isso, os códigos acima são escritos em JavaScript puro.
Se o desfoque continuar aparecendo ou houver algum popup bloqueando a tela, você pode me dizer:
• Qual é o site ou plataforma onde isso está acontecendo
• Se há alguma mensagem ou janela sobreposta ao texto
Com isso, consigo montar um comando específico para limpar a estrutura exata dessa página.
se a pagina tm botoes, tem como habilitar para clilcar e ele mudar a pagina e tla?
3 de dezembro de 2026
Sim, é possível habilitar botões desativados e liberar os cliques na página usando JavaScript no console. Quando um botão não funciona por causa de um bloqueio visual, o site geralmente usa o atributo disabled no HTML ou a regra pointer-events: none no CSS.
Cole o código abaixo na aba Console (F12) e aperte Enter para destravar todos os botões e links da tela:
javascript
document.querySelectorAll('button, a, input, [role="button"]').forEach(el => {
  // 1. Remove o atributo HTML que desativa o botão
  el.removeAttribute('disabled');
  el.disabled = false;
  el.removeAttribute('aria-disabled');

  // 2. Libera o clique caso esteja bloqueado por CSS
  el.style.setProperty('pointer-events', 'auto', 'important');
  el.style.setProperty('cursor', 'pointer', 'important');
  el.style.setProperty('opacity', '1', 'important');
});
Use o código com cuidado.

E se mesmo assim o botão não mudar de página?

Habilitar o botão visualmente funciona quando o bloqueio é apenas na interface. Porém, existem dois cenários em que ele pode continuar sem ação:
• Camada invisível na frente: Se houver um modal ou fundo escuro bloqueando a tela inteira, o seu clique bate nessa camada antes de chegar ao botão. Você pode tentar remover camadas sobrepostas com este comando:
javascript
document.querySelectorAll('div').forEach(el => {
  const s = window.getComputedStyle(el);
  if ((s.position === 'fixed' || s.position === 'absolute') && parseInt(s.zIndex) > 10) {
    el.remove();
  }
});
Use o código com cuidado.
• Bloqueio no código do site (JavaScript/Servidor): Se o botão não tiver um link (href) e depender de uma função interna do site para carregar a próxima página, o próprio site pode verificar se você tem permissão (como login ou assinatura) antes de trocar de tela. Nesse caso, destravar o botão no navegador não faz a função rodar.
Se o botão ficar clicável mas não abrir a próxima tela, me conte:
• O que acontece quando você passa o mouse ou clica nele agora?
• É um botão de avançar página (como "Próximo" ou números de página) ou de enviar formulário?
Com esses detalhes, posso te ajudar a ver se o link da próxima página está escondido no código HTML.
me de um comando unico com totas as liberacoes?
3 de dezembro de 2026
Aqui está o comando único que junta todas as liberações (remove o desfoque, destrava a rolagem e habilita os botões e cliques).
Abra o Console (F12), cole todo o bloco abaixo e aperte Enter:
javascript
(() => {
  // 1. Destrava a rolagem da página
  document.documentElement.style.setProperty('overflow', 'auto', 'important');
  document.body.style.setProperty('overflow', 'auto', 'important');
  document.body.style.setProperty('pointer-events', 'auto', 'important');

  // 2. Remove blur e libera cliques em todos os elementos
  document.querySelectorAll('*').forEach(el => {
    const s = window.getComputedStyle(el);
    if (s.filter && s.filter.includes('blur')) el.style.setProperty('filter', 'none', 'important');
    if (s.backdropFilter && s.backdropFilter.includes('blur')) el.style.setProperty('backdrop-filter', 'none', 'important');
    if (s.pointerEvents === 'none') el.style.setProperty('pointer-events', 'auto', 'important');
    if (s.userSelect === 'none') el.style.setProperty('user-select', 'auto', 'important');
  });

  // 3. Habilita botões, links e campos desativados
  document.querySelectorAll('button, a, input, select, textarea, [role="button"]').forEach(el => {
    el.removeAttribute('disabled');
    el.removeAttribute('aria-disabled');
    el.disabled = false;
    el.style.setProperty('cursor', 'pointer', 'important');
    if (parseFloat(window.getComputedStyle(el).opacity) < 1) {
      el.style.setProperty('opacity', '1', 'important');
    }
  });

  // 4. Remove camadas sobrepostas (modais/overlays que bloqueiam a tela)
  document.querySelectorAll('div, section, aside').forEach(el => {
    const s = window.getComputedStyle(el);
    const z = parseInt(s.zIndex);
    if ((s.position === 'fixed' || s.position === 'absolute') && z > 50 && el.offsetHeight > window.innerHeight * 0.5) {
      el.remove();
    }
  });

  console.log('Liberações aplicadas!');
})();
Use o código com cuidado.

Dica rápida

• Salve como favorito (Bookmarklet): Se você usa isso com frequência, não precisa abrir o console toda vez. Crie um novo favorito no navegador, dê o nome que quiser e, no campo URL, cole javascript: seguido do código. Depois, é só clicar no favorito quando abrir a página.
• Recarregamento automático: Alguns sites têm scripts que reaplicam o bloqueio milissegundos depois. Se isso acontecer, basta apertar Seta para cima no console e dar Enter novamente.
Se algum elemento específico da página sumir por engano (por causa da remoção de camadas sobrepostas) ou se o bloqueio voltar sozinho, me avise qual é o comportamento da página para que eu ajuste o filtro de remoção do script.
As respostas da IA podem conter erros. Para orientação jurídica, consulte um profissional. Saiba mais
tem todas?
3 de dezembro de 2026
Não, o script anterior cobre apenas os bloqueios visuais mais comuns, mas existem outras técnicas que os sites usam para travar a tela. Para ter um comando realmente completo no lado do navegador, vale incluir também a remoção de bloqueios de texto, menus de contexto e proteções que reaplicam o filtro automaticamente.
Aqui está uma versão mais completa, que adiciona a liberação de clique direito, cópia de texto, remoção de classes comuns de bloqueio e um vigia (MutationObserver) para impedir que o site coloque o blur de volta:
javascript
(() => {
  const liberarTudo = () => {
    // 1. Destrava rolagem e seleção de texto na raiz
    [document.documentElement, document.body].forEach(el => {
      if (!el) return;
      el.style.setProperty('overflow', 'auto', 'important');
      el.style.setProperty('position', 'static', 'important');
      el.style.setProperty('user-select', 'auto', 'important');
      el.style.setProperty('-webkit-user-select', 'auto', 'important');
      el.style.setProperty('pointer-events', 'auto', 'important');
    });

    // 2. Remove blur, transparência e bloqueios de clique em todos os elementos
    document.querySelectorAll('*').forEach(el => {
      const s = window.getComputedStyle(el);
      if (s.filter && s.filter !== 'none') el.style.setProperty('filter', 'none', 'important');
      if (s.backdropFilter && s.backdropFilter !== 'none') el.style.setProperty('backdrop-filter', 'none', 'important');
      if (s.pointerEvents === 'none') el.style.setProperty('pointer-events', 'auto', 'important');
      if (s.userSelect === 'none') el.style.setProperty('user-select', 'auto', 'important');
      if (el.hasAttribute('inert')) el.removeAttribute('inert');
    });

    // 3. Habilita botões, links e formulários
    document.querySelectorAll('button, a, input, select, textarea, [role="button"]').forEach(el => {
      el.removeAttribute('disabled');
      el.removeAttribute('aria-disabled');
      el.removeAttribute('readonly');
      el.disabled = false;
      el.style.setProperty('cursor', 'pointer', 'important');
      el.style.setProperty('opacity', '1', 'important');
    });

    // 4. Remove modais, paywalls visuais e camadas sobrepostas grandes
    document.querySelectorAll('div, section, aside, dialog').forEach(el => {
      const s = window.getComputedStyle(el);
      const z = parseInt(s.zIndex);
      const isOverlay = (s.position === 'fixed' || s.position === 'absolute') && z > 20;
      const isLarge = el.offsetHeight > window.innerHeight * 0.4 && el.offsetWidth > window.innerWidth * 0.4;
      if (isOverlay && isLarge && !el.querySelector('main, article')) {
        el.remove();
      }
    });
  };

  // 5. Libera botão direito, copiar, colar e atalhos de teclado
  ['contextmenu', 'selectstart', 'copy', 'cut', 'paste', 'keydown'].forEach(evt => {
    window.addEventListener(evt, e => e.stopPropagation(), true);
    document.addEventListener(evt, e => e.stopPropagation(), true);
  });

  // 6. Roda agora e vigia a página caso o site tente bloquear de novo
  liberarTudo();
  const observer = new MutationObserver(() => liberarTudo());
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'disabled'] });

  console.log('Todas as liberações de interface estão ativas!');
})();
Use o código com cuidado.

O que esse script faz (e o limite dele)

• O que ele resolve: Além do blur e dos botões, ele remove o atributo inert (usado para congelar o fundo de modais), destrava o clique direito e o Ctrl+C, e impede que o site reaplique o bloqueio sozinho.
• O que nenhum comando de console resolve: Se o texto ou a próxima página ainda não foram enviados pelo servidor do site (por exemplo, quando o servidor envia apenas um texto falso embaralhado ou exige login no back-end para liberar o link), um comando visual no navegador não consegue criar os dados que não estão lá.
Se você testar esse comando e notar algum efeito colateral (como o menu do site desaparecer ou a página travar por causa do vigia automático), me avise qual foi o comportamento para eu ajustar o código.
qual a permissao eu dou para colar?
3 de dezembro de 2026
Para liberar a colagem de códigos no Console do navegador, digite allow pasting (ou permitir colar, se o seu navegador estiver em português) diretamente na linha de comando do Console e aperte Enter.
Esse aviso aparece porque navegadores como Chrome, Edge e Firefox bloqueiam a colagem por padrão para proteger você contra ataques de engenharia social (chamados de Self-XSS), onde sites maliciosos enganam o usuário para colar scripts perigosos.

Como liberar passo a passo

• No Chrome, Edge e Brave: Clique na área onde você digita no Console, escreva allow pasting (sem aspas) e aperte Enter. Depois disso, você já pode usar Ctrl + V normalmente.
• No Firefox: Digite allow pasting no Console e aperte Enter. Em versões mais antigas, o navegador pode pedir permitir colar se a interface estiver traduzida.
• Alternativa permanente (se preferir não digitar toda vez): Você pode salvar o código como um Favorito (Bookmarklet) na barra do navegador. Basta criar um favorito novo, colocar javascript: seguido do código no campo de URL e clicar nele quando estiver na página desejada.
