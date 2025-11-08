<h1>Bem-vindo(a) ao Turtly</h1>

<p><strong>Turtly</strong> é um aplicativo que utiliza o método <strong>Pomodoro</strong> para ajudar você a manter o foco e a produtividade.<br>
Com um <strong>tema aquático</strong> que transmite <strong>relaxamento e tranquilidade</strong>, o app oferece uma experiência leve e divertida, repleta de <strong>animais marinhos</strong>.</p>

<p>Você pode escolher entre <strong>modo de foco</strong>, <strong>pausa curta</strong> e <strong>pausa longa</strong>, equilibrando concentração e descanso para atingir seus objetivos, seja estudando, trabalhando ou realizando qualquer outra atividade que exija atenção.</p>

<h2>🚀Como começar</h2>

<h3>1) Faça um fork do projeto</h3>
<ol>
  <li>
     Acesse o repositório do Turtly no GitHub: 
     <a href="https://github.com/viinii3/Turtly" target="_blank">
        Repositório do App Turtly
     </a>
  </li>
  <li>Clique no botão <strong>"Fork"</strong>.</li>
</ol>

<h3>2️) Clone o repositório forkado</h3>
<p>Após criar o fork, clone o projeto para a sua máquina local:</p>

<pre><code>git clone https://github.com/&lt;seu-usuario&gt;/turtly.git
</code></pre>

<p>Em seguida, entre na pasta do projeto:</p>

<pre><code>cd turtly
</code></pre>

<h2>⚙️Instalar dependências</h2>

<pre><code>npm install
</code></pre>

<h2>▶️Iniciar o app</h2>

<pre><code>npx expo start
</code></pre>

<p>No terminal, você verá opções para abrir o app em:</p>
<ul>
  <li><strong>Development build</strong></li>
  <li><strong>Emulador Android</strong></li>
  <li><strong>Simulador iOS</strong></li>
  <li><strong>Expo Go</strong> (modo sandbox para testes rápidos)</li>
</ul>

<p>Você pode começar a desenvolver editando os arquivos dentro do diretório <strong>app/</strong>.<br>
Este projeto utiliza <strong>file-based routing</strong>.</p>

<h2>🆑Criar um novo projeto limpo</h2>

<pre><code>npm run reset-project
</code></pre>

<p>Esse comando move o código de exemplo para o diretório <code>app-example</code> e cria uma nova estrutura limpa no diretório <code>app/</code> para você iniciar o desenvolvimento.</p>
