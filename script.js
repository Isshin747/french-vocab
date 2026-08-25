const vocabulary = {

  /* =====================
     A1
  ===================== */

  A1: [

    {
      word: "parler",
      meaning: "話す",
      sentence:
        "Je parle français.",
      sentenceMeaning:
        "私はフランス語を話します。"
    },

    {
      word: "manger",
      meaning: "食べる",
      sentence:
        "Je mange une pomme.",
      sentenceMeaning:
        "私はリンゴを食べます。"
    },

    {
      word: "habiter",
      meaning: "住む",
      sentence:
        "J'habite au Japon.",
      sentenceMeaning:
        "私は日本に住んでいます。"
    },

    {
      word: "aimer",
      meaning: "好きである",
      sentence:
        "J'aime apprendre le français.",
      sentenceMeaning:
        "私はフランス語を学ぶのが好きです。"
    },

    {
      word: "travailler",
      meaning: "働く",
      sentence:
        "Je travaille dans un restaurant.",
      sentenceMeaning:
        "私はレストランで働いています。"
    }

  ],


  /* =====================
     A2
  ===================== */

  A2: [

    {
      word: "choisir",
      meaning: "選ぶ",
      sentence:
        "Je dois choisir un cadeau.",
      sentenceMeaning:
        "私はプレゼントを選ばなければなりません。"
    },

    {
      word: "préparer",
      meaning: "準備する",
      sentence:
        "Je prépare mon voyage.",
      sentenceMeaning:
        "私は旅行の準備をしています。"
    },

    {
      word: "oublier",
      meaning: "忘れる",
      sentence:
        "J'ai oublié mon téléphone.",
      sentenceMeaning:
        "私は携帯電話を忘れました。"
    },

    {
      word: "attendre",
      meaning: "待つ",
      sentence:
        "J'attends mon ami.",
      sentenceMeaning:
        "私は友達を待っています。"
    },

    {
      word: "visiter",
      meaning: "訪れる",
      sentence:
        "Nous allons visiter Paris.",
      sentenceMeaning:
        "私たちはパリを訪れる予定です。"
    }

  ],


  /* =====================
     B1
  ===================== */

  B1: [

    {
      word: "améliorer",
      meaning: "改善する",
      sentence:
        "Je veux améliorer mon français.",
      sentenceMeaning:
        "私はフランス語を上達させたいです。"
    },

    {
      word: "réussir",
      meaning: "成功する・合格する",
      sentence:
        "Elle travaille beaucoup pour réussir son examen.",
      sentenceMeaning:
        "彼女は試験に合格するために一生懸命勉強しています。"
    },

    {
      word: "découvrir",
      meaning: "発見する",
      sentence:
        "J'aimerais découvrir de nouveaux pays.",
      sentenceMeaning:
        "私は新しい国々を知りたいです。"
    },

    {
      word: "comprendre",
      meaning: "理解する",
      sentence:
        "Je commence à comprendre cette question.",
      sentenceMeaning:
        "私はこの問題を理解し始めています。"
    },

    {
      word: "profiter",
      meaning: "活用する・楽しむ",
      sentence:
        "Il faut profiter de cette occasion.",
      sentenceMeaning:
        "この機会を活用するべきです。"
    }

  ],


  /* =====================
     B2
  ===================== */

  B2: [

    {
      word: "souligner",
      meaning: "強調する",
      sentence:
        "Il faut souligner l'importance de l'éducation.",
      sentenceMeaning:
        "教育の重要性を強調する必要があります。"
    },

    {
      word: "encourager",
      meaning: "促す・励ます",
      sentence:
        "Le gouvernement encourage les jeunes à étudier à l'étranger.",
      sentenceMeaning:
        "政府は若者に海外留学を促しています。"
    },

    {
      word: "entraîner",
      meaning: "引き起こす",
      sentence:
        "Cette décision pourrait entraîner des problèmes.",
      sentenceMeaning:
        "この決定は問題を引き起こす可能性があります。"
    },

    {
      word: "contribuer",
      meaning: "貢献する",
      sentence:
        "Cette politique contribue à réduire la pollution.",
      sentenceMeaning:
        "この政策は汚染の削減に貢献しています。"
    },

    {
      word: "remettre en question",
      meaning: "疑問視する",
      sentence:
        "Cette étude remet en question cette théorie.",
      sentenceMeaning:
        "この研究はその理論に疑問を投げかけています。"
    }

  ],


  /* =====================
     C1
  ===================== */

  C1: [

    {
      word: "préconiser",
      meaning: "推奨する・提唱する",
      sentence:
        "Les chercheurs préconisent une nouvelle approche.",
      sentenceMeaning:
        "研究者たちは新しいアプローチを提唱しています。"
    },

    {
      word: "s'avérer",
      meaning: "〜であることが判明する",
      sentence:
        "Cette méthode s'est avérée efficace.",
      sentenceMeaning:
        "この方法は効果的であることが分かりました。"
    },

    {
      word: "nuancer",
      meaning: "ニュアンスを加える・限定する",
      sentence:
        "Il faut nuancer cette conclusion.",
      sentenceMeaning:
        "この結論には一定の留保を加える必要があります。"
    },

    {
      word: "susciter",
      meaning: "引き起こす・喚起する",
      sentence:
        "Cette décision a suscité de nombreuses réactions.",
      sentenceMeaning:
        "この決定は多くの反応を引き起こしました。"
    },

    {
      word: "entraver",
      meaning: "妨げる",
      sentence:
        "Le manque de ressources peut entraver le développement.",
      sentenceMeaning:
        "資源不足は発展を妨げる可能性があります。"
    }

  ]

};


// =====================
// 現在の状態
// =====================

let currentLevel =
  "A1";

let currentIndex =
  0;

let stopped =
  false;


// =====================
// HTML取得
// =====================

const wordText =
  document.getElementById(
    "word"
  );

const meaningText =
  document.getElementById(
    "meaning"
  );

const sentenceText =
  document.getElementById(
    "sentence"
  );

const sentenceMeaningText =
  document.getElementById(
    "sentenceMeaning"
  );

const progressText =
  document.getElementById(
    "progress"
  );

const levelText =
  document.getElementById(
    "levelText"
  );

const menuTitle =
  document.getElementById(
    "menuTitle"
  );

const wordList =
  document.getElementById(
    "wordList"
  );


const playBtn =
  document.getElementById(
    "playBtn"
  );

const stopBtn =
  document.getElementById(
    "stopBtn"
  );

const previousBtn =
  document.getElementById(
    "previousBtn"
  );

const nextBtn =
  document.getElementById(
    "nextBtn"
  );


const levelButtons =
  document.querySelectorAll(
    ".level-btn"
  );


// =====================
// 現在レベルの単語
// =====================

function getCurrentWords() {

  return vocabulary[
    currentLevel
  ];

}


// =====================
// 単語表示
// =====================

function showWord() {

  const words =
    getCurrentWords();

  const item =
    words[currentIndex];


  wordText.textContent =
    item.word;

  meaningText.textContent =
    item.meaning;

  sentenceText.textContent =
    item.sentence;

  sentenceMeaningText.textContent =
    item.sentenceMeaning;

  progressText.textContent =
    `${currentIndex + 1} / ${words.length}`;

  levelText.textContent =
    currentLevel;


  updateActiveWord();

}


// =====================
// 単語目次を作る
// =====================

function createWordMenu() {

  const words =
    getCurrentWords();


  wordList.innerHTML =
    "";


  menuTitle.textContent =
    `${currentLevel} Vocabulary`;


  words.forEach(
    function(item, index) {

      const button =
        document.createElement(
          "button"
        );


      button.className =
        "word-item";


      button.textContent =
        `${index + 1}. ${item.word}`;


      button.addEventListener(
        "click",
        function() {

          stopAudio();

          currentIndex =
            index;

          showWord();

        }
      );


      wordList.appendChild(
        button
      );

    }
  );


  updateActiveWord();

}


// =====================
// 選択中の単語を色変更
// =====================

function updateActiveWord() {

  const items =
    document.querySelectorAll(
      ".word-item"
    );


  items.forEach(
    function(item, index) {

      item.classList.toggle(
        "active",
        index === currentIndex
      );

    }
  );

}


// =====================
// フランス語音声
// =====================

function speakFrench(
  text,
  onEnd
) {

  const speech =
    new SpeechSynthesisUtterance(
      text
    );


  speech.lang =
    "fr-FR";

  speech.rate =
    0.85;

  speech.pitch =
    1;

  speech.volume =
    1;


  speech.onend =
    function() {

      if (
        !stopped &&
        onEnd
      ) {

        onEnd();

      }

    };


  window
    .speechSynthesis
    .speak(
      speech
    );

}


// =====================
// 自動再生
// =====================

function playCurrentWord() {

  stopped =
    false;


  window
    .speechSynthesis
    .cancel();


  const words =
    getCurrentWords();

  const item =
    words[currentIndex];


  // 単語を読む
  speakFrench(
    item.word,

    function() {

      if (stopped) {
        return;
      }


      // 例文を読む
      speakFrench(
        item.sentence,

        function() {

          if (stopped) {
            return;
          }


          // 次の単語
          if (
            currentIndex <
            words.length - 1
          ) {

            currentIndex++;

            showWord();


            setTimeout(
              function() {

                if (!stopped) {

                  playCurrentWord();

                }

              },
              700
            );

          }

        }
      );

    }
  );

}


// =====================
// STOP
// =====================

function stopAudio() {

  stopped =
    true;

  window
    .speechSynthesis
    .cancel();

}


// =====================
// PLAY
// =====================

playBtn.addEventListener(
  "click",
  function() {

    playCurrentWord();

  }
);


// =====================
// STOPボタン
// =====================

stopBtn.addEventListener(
  "click",
  function() {

    stopAudio();

  }
);


// =====================
// NEXT
// =====================

nextBtn.addEventListener(
  "click",
  function() {

    stopAudio();


    const words =
      getCurrentWords();


    if (
      currentIndex <
      words.length - 1
    ) {

      currentIndex++;

      showWord();

    }

  }
);


// =====================
// PREVIOUS
// =====================

previousBtn.addEventListener(
  "click",
  function() {

    stopAudio();


    if (
      currentIndex > 0
    ) {

      currentIndex--;

      showWord();

    }

  }
);


// =====================
// レベル変更
// =====================

levelButtons.forEach(
  function(button) {

    button.addEventListener(
      "click",
      function() {

        stopAudio();


        currentLevel =
          button.dataset.level;


        currentIndex =
          0;


        levelButtons.forEach(
          function(btn) {

            btn.classList.remove(
              "active"
            );

          }
        );


        button.classList.add(
          "active"
        );


        createWordMenu();

        showWord();

      }
    );

  }
);


// =====================
// 最初の表示
// =====================

createWordMenu();

showWord();