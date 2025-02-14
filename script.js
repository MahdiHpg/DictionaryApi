let $ = document;

let userWordInputElem = $.querySelector("#userWordInput");
let searchBtnElem = $.querySelector(".submitBtn");
let wordDetailsContainerElem = $.querySelector(".wordDetailsContainer");

let getWordFromAPI = async (word) => {
  let response = await fetch(
    `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
  );
  let data = await response.json();
  console.log("All Data: ", data);
  return data;
};

searchBtnElem.addEventListener("click", (event) => {
  event.preventDefault();

  getWordFromAPI(userWordInputElem.value);
  //   console.log(getWordFromAPI(userWordInputElem.value));

  getWordFromAPI(userWordInputElem.value).then((data) => {
    // console.log(data);
    if (data && !data.title) {
      let wordDetails = data[0].meanings[0].definitions.find(
        (item) => item.definition !== "" || item.definition !== undefined
      );
      //   console.log(data[0].meanings[0].definitions.definition);
      let wordExample = data[0].meanings[0].definitions.find(
        (item) => item.example !== undefined
      );
      console.log(data[0].meanings[0].definitions);
      let wordAudio = data[0].phonetics.find((item) => item.audio !== "");
      let wordPhonetic = data[0].phonetic;

      wordDetailsContainerElem.style.display = "flex";
      wordDetailsContainerElem.style.alignItems = "start";
      wordDetailsContainerElem.innerHTML = "";

      wordDetailsContainerElem.innerHTML = `
        <h2>${userWordInputElem.value}</h2>
        ${
          wordPhonetic !== undefined
            ? `<p><strong>Word Phonetic:</strong> ${wordPhonetic}</p>`
            : ""
        }
        ${
          wordDetails !== undefined
            ? `<p><strong>Word Definition:</strong> ${wordDetails.definition}</p>`
            : ""
        }
        ${
          wordExample !== undefined
            ? `<p><strong>Word Example:</strong> ${wordExample.example}</p>`
            : ""
        }
        ${
          wordAudio
            ? `<audio controls>
          <source src="${wordAudio.audio}" type="audio/mpeg">
          Your browser does not support the audio element.`
            : ""
        }
        `;
    } else {
      wordDetailsContainerElem.style.display = "flex";
      wordDetailsContainerElem.style.alignItems = "center";
      wordDetailsContainerElem.innerHTML = `<h2>کلمه‌ای پیدا نشد!</h2>`;
    }
  });
});
