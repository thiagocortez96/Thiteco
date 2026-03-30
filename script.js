 const words = [
"CASAS","CARRO","PEDRA","PAPEL","GATOS","CACHO","LIVRO","MARTE","PLANO","TREVO",
"GRAMA","CHAVE","PORTA","NINJA","FALSO","VERDE","PRETO","BRISA","CLARO","FORTE",
"VENTO","CAMPO","SORTE","MAGIA","SONHO","RISCO","LINHA","PONTO","FRASE","TEXTO",
"DADOS","TERRA","AGUAS","AREIA","ILHAS","NORTE","LESTE","OESTE","SULDA","MUNDO",
"AMIGO","FAMIL","CASAL","FILHO","UNIAO","GRUPO","CLUBE","JOGOS","FASES","PODER",
"MAGOS","ARMAS","ESCUD","VIDAS","RISOS","CHORO","MEDOS","AMORR","RAIVA","CALMA",
"MENTE","CORPO","FORCA","SAUDE","TRENO","CORRE","PULAR","NADAR","ANDAR","PARAR",
"CRIAR","IDEIA","PLANO","AGORA","ANTES","NUNCA","SEMPRE","TALVE","CARTA","EMAIL",
"VIDEO","MIDIA","POSTE","REDES","BLOGS","LINKS","BANCO","GRANA","VALOR","PRECO",
"CUSTO","VENDA","LUCRO","PERDA","PAGAR","FESTA","DANCA","CANTO","RITMO","BANDA",
"SHOWS","PALCO","ARTES","FILME","SERIE","CENAS","DRAMA","COMED","MEXER","COZIN",
"FALAR","OUVIR","VERBO","LERDO","RAPID","CERTO","ERRAR","TENTAR","GANHO","PERCO"
];

    const secret = words[Math.floor(Math.random() * words.length)];
    let currentRow = 0;
    let currentGuess = "";
    const maxAttempts = 7;

    const board = document.getElementById("board");
    const message = document.getElementById("message");

    // criar board fixo
    for (let i = 0; i < maxAttempts; i++) {
      const row = document.createElement("div");
      row.className = "grid grid-cols-5 gap-2";

      for (let j = 0; j < 5; j++) {
        const cell = document.createElement("div");
        cell.className = "h-12 flex items-center justify-center border border-gray-600 text-lg";
        row.appendChild(cell);
      }

      board.appendChild(row);
    }

    const keysLayout = [
      "QWERTYUIOP",
      "ASDFGHJKL",
      "ENTERZXCVBNM⌫"
    ];

    const keyboard = document.getElementById("keyboard");

    keysLayout.forEach(row => {
      const div = document.createElement("div");
      div.className = "flex justify-center gap-1";

      row.split("").forEach(key => {
        const btn = document.createElement("button");
        btn.textContent = key;
        btn.className = "px-3 py-2 bg-gray-700 rounded text-sm";

        btn.onclick = () => handleKey(key);

        div.appendChild(btn);
      });

      keyboard.appendChild(div);
    });

    function handleKey(key) {
      if (message.textContent) return;

      if (key === "⌫") {
        currentGuess = currentGuess.slice(0, -1);
        updateRow();
        return;
      }

      if (key === "ENTER") {
        submitGuess();
        return;
      }

      if (currentGuess.length < 5) {
        currentGuess += key;
        updateRow();
      }
    }

    function updateRow() {
      const row = board.children[currentRow];
      for (let i = 0; i < 5; i++) {
        row.children[i].textContent = currentGuess[i] || "";
      }
    }

    function submitGuess() {
      if (currentGuess.length !== 5) return;

      const row = board.children[currentRow];

      for (let i = 0; i < 5; i++) {
        const cell = row.children[i];
        const letter = currentGuess[i];

        if (letter === secret[i]) {
          cell.classList.add("bg-green-600");
          markKey(letter, "bg-green-600");
        } else if (secret.includes(letter)) {
          cell.classList.add("bg-yellow-500");
          markKey(letter, "bg-yellow-500");
        } else {
          cell.classList.add("bg-gray-700");
          markKey(letter, "bg-gray-800");
        }
      }

      if (currentGuess === secret) {
        message.textContent = "Você venceu!";
        return;
      }

      currentRow++;
      currentGuess = "";

      if (currentRow === maxAttempts) {
        message.textContent = "Você perdeu! Palavra: " + secret;
      }
    }

    function markKey(letter, color) {
      document.querySelectorAll("button").forEach(btn => {
        if (btn.textContent === letter) {
          btn.classList.remove("bg-gray-700");
          btn.classList.add(color);
        }
      });
    }

    // teclado físico
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter") return handleKey("ENTER");
      if (e.key === "Backspace") return handleKey("⌫");

      const key = e.key.toUpperCase();
      if (/^[A-Z]$/.test(key)) {
        handleKey(key);
      }
    });