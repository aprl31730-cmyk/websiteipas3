let skor = localStorage.getItem("skor") || 0;

function mulai(){
  window.location.href = "map.html";
}

function kembali(){
  window.history.back();
}

function lanjut(){
  window.location.href = "jurnal.html";
}

function jawab(benar){
  let hasil = document.getElementById("hasil");

  if(benar){
    hasil.innerHTML = "✅ Benar!";
    skor++;
  } else {
    hasil.innerHTML = "❌ Salah!";
  }

  localStorage.setItem("skor", skor);
}

function simpanJurnal(){
  alert("Jurnal tersimpan!");
}