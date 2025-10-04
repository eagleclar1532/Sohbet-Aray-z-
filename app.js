
var login = document.querySelector(".login");
var nameInput = document.getElementById("myName");
var messages = document.getElementById("messages");
var input = document.getElementById("myInput");
messages.innerHTML = "";
var myName = "";
var ref;


const correctAdmin = "xxxx"; 


function init() {
  var firebaseConfig = {
    apiKey: "AIzaSyC8UgQvP_dDzbsSWLCWK21679zAkh9qhQ0",
    authDomain: "eagleclar-7350b.firebaseapp.com",
    databaseURL: "https://eagleclar-7350b-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "eagleclar-7350b",
    storageBucket: "eagleclar-7350b.appspot.com",
    messagingSenderId: "718442745309",
    appId: "1:718442745309:web:f1d923cdc9ba0e2784ba34"
  };

  firebase.initializeApp(firebaseConfig);

  ref = firebase.database().ref("messages");


  ref.on("child_added", (snapshot) => {
    var msg = snapshot.val();
    ekleMesaj(msg);
  });
}

function ekleMesaj(msg) {
  var html = "";
  if (msg.sender === myName) {
    html += '<li class="message mine">';
    html += '<p class="text">' + msg.message + '</p>';
    html += '<span class="date">' + tarihCevir(msg.time) + '</span>';
    html += '</li>';
  } else {
    html += '<li class="message">';
    html += '<p class="text">' + msg.message + '</p>';
    html += '<span class="date">' + tarihCevir(msg.time) + '</span>';
    html += '<span class="sender">' + msg.sender + '</span>';
    html += '</li>';
  }
  messages.innerHTML += html;
  messages.scroll({ behavior: "smooth", top: 999999999 });
}


function sohbeteBasla() {
  myName = nameInput.value.trim();
  if (myName.length > 0) {
    login.classList.add("hidden");
    init();
  }
}


function tarihCevir(stamp) {
  var dt = new Date(stamp);
  var s = "0" + dt.getHours();
  var d = "0" + dt.getMinutes();
  return s.slice(-2) + ":" + d.slice(-2);
}


function mesajGönder() {
  var msg = input.value.trim();
  if (msg.length > 0) {
    ref.push().set({
      sender: myName,
      message: msg,
      time: firebase.database.ServerValue.TIMESTAMP
    });
    input.value = "";
  }
}


input.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    mesajGönder();
  }
});


function adminTemizle() {
  const name = prompt("Admin ismini gir:").trim();

  if (name !== correctAdmin) {
    alert("Admin ismi yanlış!");
    return;
  }


  ref.remove()
    .then(() => {
      messages.innerHTML = ""; 
      alert("Tüm sohbetler silindi!");
    })
    .catch((err) => {
      console.error(err);
      alert("Bir hata oluştu!");
    });
}
