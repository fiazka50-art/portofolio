let board = ["", "", "", "", "", "", "", "", ""];
let giliran = "❌";
let mode = "2p";
let gameOver = false;
let skorX = 0, skorO = 0, skorSeri = 0;

const menang = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function setMode(m) {
  mode = m;
  document.getElementById('btn2p').classList.toggle('active', m === '2p');
  document.getElementById('btnBot').classList.toggle('active', m === 'bot');
  resetGame();
}

function main(i) {
  if (board[i] !== "" || gameOver) return;
  isiKotak(i, giliran);
  if (cekMenang()) return;

  if (mode === 'bot' && giliran === '⭕') {
    setTimeout(langkahBot, 400);
  }
}

function isiKotak(i, pemain) {
  board[i] = pemain;
  const cells = document.querySelectorAll('.cell');
  cells[i].textContent = pemain;
}

function langkahBot() {
  if (gameOver) return;
  let kosong = [];
  for (let i = 0; i < 9; i++) if (board[i] === "") kosong.push(i);
  if (kosong.length === 0) return;

  let pilih = cariLangkahMenang('⭕') ?? cariLangkahMenang('❌') ?? kosong[Math.floor(Math.random() * kosong.length)];
  isiKotak(pilih, '⭕');
  cekMenang();
}

function cariLangkahMenang(pemain) {
  for (let combo of menang) {
    let [a,b,c] = combo;
    let vals = [board[a], board[b], board[c]];
    if (vals.filter(v => v === pemain).length === 2 && vals.includes("")) {
      return combo[vals.indexOf("")];
    }
  }
  return null;
}

function cekMenang() {
  for (let combo of menang) {
    let [a,b,c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      gameOver = true;
      const cells = document.querySelectorAll('.cell');
      combo.forEach(idx => cells[idx].classList.add('winner'));
      document.getElementById('status').textContent = `🎉 Pemenang: ${board[a]}!`;
      if (board[a] === '❌') skorX++; else skorO++;
      updateSkor();
      return true;
    }
  }
  if (!board.includes("")) {
    gameOver = true;
    document.getElementById('status').textContent = `🤝 Seri!`;
    skorSeri++;
    updateSkor();
    return true;
  }
  giliran = giliran === '❌' ? '⭕' : '❌';
  document.getElementById('status').textContent = `Giliran: ${giliran}`;
  return false;
}

function updateSkor() {
  document.getElementById('skor').textContent = `❌ : ${skorX} | ⭕ : ${skorO} | Seri : ${skorSeri}`;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  giliran = "❌";
  gameOver = false;
  document.querySelectorAll('.cell').forEach(c => {
    c.textContent = "";
    c.classList.remove('winner');
  });
  document.getElementById('status').textContent = `Giliran: ❌`;
}