const adviceMessages = {
  good: "Enerjin iyiyse planlanan antrenmanı uygula. Yine de ilk haftalarda hafif ağırlık ve kontrollü teknik öncelikli.",
  tired: "Bugün ağırlıkları azalt veya 15–20 dakika rahat yürüyüş ve hafif hareketlilik yap. Dinlenmek de programın parçasıdır.",
  sore: "Belirgin kas ağrısı varsa aynı kas grubunu zorlamadan dinlen veya hafif yürüyüş yap. Şiddetli ya da olağandışı ağrıyı normal kabul etme.",
  knee: "Bugün dizini rahatsız eden squat, otur-kalk ve yürüyüşü atla. Ağrısızsa oturarak üst vücut çalışmaları ve hafif merkez bölge egzersizleri seç. Ağrı sürer, artar veya şişlik olursa egzersizi bırakıp sağlık uzmanına danış.",
  short: "15 dakikalık seçenek: 3 dakika ısınma, 2 tur duvar şınavı, hafif dambıl row, kalça köprüsü ve çapraz kol-bacak uzatma. Ağrısız aralıkta çalış."
};

export function getAdvice() {
  const feeling = document.getElementById("feeling").value;
  const box = document.getElementById("advice");
  box.textContent = adviceMessages[feeling] || adviceMessages.good;
  box.classList.remove("hidden");
}
