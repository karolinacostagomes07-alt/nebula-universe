
const grupos = {
  "Stray Kids": {
    historia: "Stray Kids é um grupo sul-coreano formado pela JYP Entertainment, que estreou em 2018.",
    integrantes: "Bang Chan, Lee Know, Changbin, Hyunjin, Han, Felix, Seungmin e I.N."
  },
  "TWICE": {
    historia: "TWICE é um grupo feminino da JYP Entertainment que estreou em 2015.",
    integrantes: "Nayeon, Jeongyeon, Momo, Sana, Jihyo, Mina, Dahyun, Chaeyoung e Tzuyu."
  },
  "BLACKPINK": {
    historia: "BLACKPINK é um grupo feminino da YG Entertainment que estreou em 2016.",
    integrantes: "Jisoo, Jennie, Rosé e Lisa."
  },
  "IVE": {
    historia: "IVE é um grupo feminino da Starship Entertainment que estreou em 2021.",
    integrantes: "Yujin, Gaeul, Rei, Wonyoung, Liz e Leeseo."
  },
  "ILLIT": {
    historia: "ILLIT é um grupo feminino que estreou em 2024 pela BELIFT LAB.",
    integrantes: "Yunah, Minju, Moka, Wonhee e Iroha."
  },
  "BABYMONSTER": {
    historia: "BABYMONSTER é um grupo feminino da YG Entertainment que estreou em 2024.",
    integrantes: "Ruka, Pharita, Asa, Ahyeon, Rami, Rora e Chiquita."
  },
  "BTS": {
    historia: "BTS é um grupo sul-coreano da Big Hit Music que estreou em 2013.",
    integrantes: "RM, Jin, Suga, j-hope, Jimin, V e Jungkook."
  },
  "SEVENTEEN": {
    historia: "SEVENTEEN é um grupo da PLEDIS Entertainment que estreou em 2015.",
    integrantes: "S.Coups, Jeonghan, Joshua, Jun, Hoshi, Wonwoo, Woozi, DK, Mingyu, The8, Seungkwan, Vernon e Dino."
  },
  "ATEEZ": {
    historia: "ATEEZ é um grupo da KQ Entertainment que estreou em 2018.",
    integrantes: "Hongjoong, Seonghwa, Yunho, Yeosang, San, Mingi, Wooyoung e Jongho."
  },
  "TXT": {
    historia: "TOMORROW X TOGETHER, também conhecido como TXT, estreou em 2019.",
    integrantes: "Soobin, Yeonjun, Beomgyu, Taehyun e Huening Kai."
  },
  "ENHYPEN": {
    historia: "ENHYPEN é um grupo formado pelo programa I-LAND e estreou em 2020.",
    integrantes: "Jungwon, Heeseung, Jay, Jake, Sunghoon, Sunoo e Ni-ki."
  },
  "LE SSERAFIM": {
    historia: "LE SSERAFIM é um grupo feminino que estreou em 2022.",
    integrantes: "Sakura, Kim Chaewon, Huh Yunjin, Kazuha e Hong Eunchae."
  },
  "aespa": {
    historia: "aespa é um grupo feminino da SM Entertainment que estreou em 2020.",
    integrantes: "Karina, Giselle, Winter e Ningning."
  },
  "NMIXX": {
    historia: "NMIXX é um grupo feminino da JYP Entertainment que estreou em 2022.",
    integrantes: "Lily, Haewon, Sullyoon, Bae, Jiwoo e Kyujin."
  },
  "Red Velvet": {
    historia: "Red Velvet é um grupo feminino da SM Entertainment que estreou em 2014.",
    integrantes: "Irene, Seulgi, Wendy, Joy e Yeri."
  },
  "ITZY": {
    historia: "ITZY é um grupo feminino da JYP Entertainment que estreou em 2019.",
    integrantes: "Yeji, Lia, Ryujin, Chaeryeong e Yuna."
  },
  "NCT": {
    historia: "NCT é um projeto musical da SM Entertainment com diferentes unidades.",
    integrantes: "O projeto possui várias unidades e muitos integrantes."
  },
  "EXO": {
    historia: "EXO é um grupo da SM Entertainment que estreou em 2012.",
    integrantes: "Suho, Xiumin, Lay, Baekhyun, Chen, Chanyeol, D.O., Kai e Sehun."
  },
  "SHINee": {
    historia: "SHINee é um grupo da SM Entertainment que estreou em 2008.",
    integrantes: "Onew, Key, Minho e Taemin."
  },
  "MAMAMOO": {
    historia: "MAMAMOO é um grupo feminino que estreou em 2014.",
    integrantes: "Solar, Moonbyul, Wheein e Hwasa."
  }
};

const botoesGrupos = document.querySelectorAll(".grupo");
const pesquisa = document.getElementById("pesquisaGrupo");
const nenhumGrupo = document.getElementById("nenhumGrupo");

const detalhes = document.getElementById("detalhesGrupo");
const nomeGrupo = document.getElementById("nomeGrupo");
const historiaGrupo = document.getElementById("historiaGrupo");
const integrantesGrupo = document.getElementById("integrantesGrupo");

const abaGrupos = document.getElementById("abaGrupos");
const abaInformacoes = document.getElementById("abaInformacoes");
const paginaGrupos = document.getElementById("paginaGrupos");
const paginaInformacoes = document.getElementById("paginaInformacoes");

botoesGrupos.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const nome = botao.dataset.grupo;
    const grupo = grupos[nome];

    if (!grupo) return;

    nomeGrupo.textContent = nome;
    historiaGrupo.textContent = grupo.historia;
    integrantesGrupo.textContent = grupo.integrantes;

    detalhes.hidden = false;
    detalhes.scrollIntoView({ behavior: "smooth" });
  });
});

pesquisa.addEventListener("input", function () {
  const termo = pesquisa.value.toLowerCase();
  let encontrados = 0;

  botoesGrupos.forEach(function (botao) {
    const nome = botao.dataset.grupo.toLowerCase();
    const mostrar = nome.includes(termo);

    botao.hidden = !mostrar;

    if (mostrar) encontrados++;
  });

  nenhumGrupo.hidden = encontrados > 0;
});

abaGrupos.addEventListener("click", function () {
  paginaGrupos.hidden = false;
  paginaInformacoes.hidden = true;
});

abaInformacoes.addEventListener("click", function () {
  paginaGrupos.hidden = true;
  paginaInformacoes.hidden = false;
});
