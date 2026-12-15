# 🍮 Pudim & Caramelo — Aplicativo Mobile de Delivery Artesanal

Aplicativo mobile desenvolvido em **React Native** com **Expo** para simulação completa de encomendas e pedidos de uma confeitaria artesanal especializada em pudins gourmet. O projeto une boas práticas de engenharia de software mobile, gerenciamento de estado global e uma identidade visual inspirada em menus de alta gastronomia.

---

## ✨ Funcionalidades Principais

* **Identificação Rápida do Cliente (`RegisterScreen`):**
  * Formulário inicial solicitando **Nome Completo** e **Telefone / WhatsApp**.
  * **Máscara automática em tempo real** para celular brasileiro `(XX) XXXXX-XXXX`, bloqueando caracteres não numéricos e limitando a entrada a 11 dígitos.
  * Validação de campos obrigatórios antes de liberar o acesso ao cardápio.
* **Tela de Boas-Vindas Personalizada (`HomeScreen`):**
  * Saudação dinâmica com o nome do cliente identificado na entrada.
  * Apresentação visual da marca com fotografia em destaque e acesso direto ao catálogo.
* **Cardápio Interativo com Busca e Filtros (`MenuScreen` & `PudimCard`):**
  * Filtragem instantânea por categorias (**Todos**, **Clássicos** e **Especiais**).
  * Barra de busca em tempo real por sabor com botão rápido (`✕`) para limpar a pesquisa.
  * **Controle de quantidade sincronizado direto no cardápio:** botão `+ ADICIONAR` que alterna automaticamente para os controles `− [quantidade] +` em sincronia com o carrinho.
  * Barra inferior flutuante exibindo em tempo real o total de itens selecionados e o valor parcial do pedido.
* **Carrinho de Compras Dinâmico (`CartScreen`):**
  * Listagem detalhada dos itens escolhidos com preço unitário e cálculo automático de subtotal por item.
  * Controles de incremento (`+`) e decremento (`−`), removendo automaticamente o item caso a quantidade chegue a zero.
  * Cálculo automático do total de unidades e do valor total da compra utilizando métodos funcionais (`reduce`).
* **Comprovante Digital em Formato Ticket (`OrderSummaryScreen`):**
  * Tela exclusiva de confirmação exibida ao finalizar o pedido, estilizada como um recibo físico com recortes laterais, linha tracejada e código de barras ilustrativo.
  * Detalhamento completo de cada item adquirido, subtotais, valor total pago, número do pedido e horário.
  * Botão **Novo Atendimento**, que reinicia a pilha de navegação diretamente para a tela de cadastro de um próximo cliente.

---

## 🎨 Identidade Visual

O design foi estruturado para transmitir a experiência de um **atelier de alta confeitaria**:
* **Paleta de Cores:** Pergaminho creme quente (`#FAF6F0`), marfim (`#FFFFFF`), cacau profundo (`#261710`), caramelo tostado (`#9C5221`) e detalhes em dourado envelhecido (`#C59B47`).
* **Tipografia:** Combinação de fontes serifadas clássicas (`Georgia` / `serif`) nos títulos e valores com fontes sans-serif limpas para leitura confortável.

---

## 🛠️ Tecnologias Utilizadas

* **[React Native](https://reactnative.dev/)** — Desenvolvimento de interfaces nativas multiplataforma (Android e iOS).
* **[Expo](https://expo.dev/)** — Ambiente de execução, build e testes rápidos via Expo Go.
* **[React Navigation (Native Stack)](https://reactnavigation.org/)** — Gerenciamento de rotas e fluxo de navegação entre telas.
* **[React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context)** — Adaptação segura às áreas úteis da tela em diferentes dispositivos.
* **JavaScript (ES6+)** — Hooks (`useState`) e manipulação imutável de arrays (`map`, `filter`, `reduce`, `find`).

---

## 📂 Estrutura de Pastas

```text
pudim-caramelo/
├── assets/
│   └── pudins/              # Imagens dos sabores do cardápio
├── src/
│   ├── components/
│   │   └── PudimCard.js     # Cartão de exibição de produto com controle de quantidade
│   ├── data/
│   │   └── pudins.js        # Base de dados estruturada do cardápio
│   └── screens/
│       ├── RegisterScreen.js      # Tela inicial de cadastro rápido com máscara de telefone
│       ├── HomeScreen.js          # Tela de boas-vindas personalizada
│       ├── MenuScreen.js          # Cardápio com busca, filtros por categoria e resumo
│       ├── CartScreen.js          # Carrinho com cálculo de subtotais e total
│       └── OrderSummaryScreen.js  # Tela final de comprovante em formato ticket
├── App.js                   # Configuração de rotas e estado global do pedido
├── app.json                 # Metadados do aplicativo Expo
├── package.json             # Dependências do projeto
└── README.md                # Documentação do projeto