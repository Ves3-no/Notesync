localStorage.getItem("User");
if (localStorage.getItem("User") == null) {
    forsteGangPopUp_()
}
function Nytt_Notat() {
    document.getElementById("Nynotat").style.display = "block";
    document.getElementById("Notat").style.display = "none";
    document.getElementById("Rediger").style.display = "none";
    document.getElementById("Lagre_Knapp").style.display = "block";
    document.getElementById("Lagre_Knapp_Rediger").style.display = "none";
    document.getElementById("Slett_Knapp").style.display = "none";

    document.getElementById("Tittel").value = "";
    document.getElementById("Dato").value = "";
    document.getElementById("Innhold").value = "";
}
function Slett_() {
    document.getElementById("SlettPopUp").style.display = "flex";
    document.getElementById("PopUps").style.display = "flex";
}
function Slett_Avbryt() {
    document.getElementById("SlettPopUp").style.display = "none";
    document.getElementById("PopUps").style.display = "none";
}
function forsteGangPopUp_() {
    document.getElementById("forsteGangPopUp").style.display = "flex";
    document.getElementById("PopUps").style.display = "flex";
}
function LukkForsteGangPopUp_() {
    localStorage.setItem("User", "1");
    document.getElementById("forsteGangPopUp").style.display = "none";
    document.getElementById("PopUps").style.display = "none";
}
function skjekkOmJegHarLagetSaaMangeNotaterFinnes() {
    if (localStorage.getItem("JegHarLagetSaaMangeNotater") > 1) {
        JegHarLagetSaaMangeNotater = localStorage.getItem("JegHarLagetSaaMangeNotater");

    }
    else {
        JegHarLagetSaaMangeNotater = 1
        document.getElementById("Rediger").style.display = "none";
        document.getElementById("Slett_Knapp").style.display = "none";
    }}
function Lagre_() {
    console.log("Lagre_() Kalt");
    if (document.getElementById("Tittel").value == ""|| document.getElementById("Tittel").value == null){
        document.getElementById("Tittel").value = ("Notat" + JegHarLagetSaaMangeNotater)
    }
    if (document.getElementById("Tittel").value == "" || document.getElementById("Dato").value == "" || document.getElementById("Innhold").value == "") {
        console.log("Du har ikke skrevet nokk")
    } else {
    document.getElementById("Nynotat").style.display = "none";
    document.getElementById("Notat").style.display = "block";
    document.getElementById("Rediger").style.display = "block";
    
    var Tittel = document.getElementById("Tittel").value;
    var Dato = document.getElementById("Dato").value;
    var Innhold = document.getElementById("Innhold").value;
 
    

    localStorage.setItem("Tittel" + JegHarLagetSaaMangeNotater, Tittel);
    localStorage.setItem("Dato" + JegHarLagetSaaMangeNotater, Dato);
    localStorage.setItem("Innhold" + JegHarLagetSaaMangeNotater, Innhold);
    document.getElementById("Lagre_Knapp").style.display = "none";
    document.getElementById("Slett_Knapp").style.display = "block";

    localStorage.setItem("nyesteNotatStorage", JegHarLagetSaaMangeNotater);
    
    var nyesteNotat = localStorage.getItem("nyesteNotatStorage");

    console.log("nyeste notat er: " + nyesteNotat);

    JegHarLagetSaaMangeNotater = Number(JegHarLagetSaaMangeNotater) + 1;
    
    localStorage.setItem("JegHarLagetSaaMangeNotater", JegHarLagetSaaMangeNotater);
    console.log("Lagre_() neste notat får nummer: " + JegHarLagetSaaMangeNotater);

    Tittel = "";
    Dato = "";
    Innhold = "";

    console.log("Lagre_() Ferdig");
    Vis_NyesteNotat(); 
    lagListeOverNotater()
    }
}

function Vis_NyesteNotat() {
    var nyesteNotat = localStorage.getItem("nyesteNotatStorage");
     
    console.log("Vis_NyesteNotat() Kalt");

    document.getElementById("Notat_Tittel").innerHTML = localStorage.getItem("Tittel" + nyesteNotat);
    document.getElementById("Notat_Dato").innerHTML = localStorage.getItem("Dato" + nyesteNotat);
    document.getElementById("Notat_Innhold").innerHTML = localStorage.getItem("Innhold" + nyesteNotat);
    console.log("Vis_NyesteNotat() Ferdig");
    console.log("Nyeste notat er: " + nyesteNotat);
    
    
}
skjekkOmJegHarLagetSaaMangeNotaterFinnes();
if (localStorage.getItem("nyesteNotatStorage" === null) || localStorage.getItem("nyesteNotatStorage") == 0) {
    var nyesteNotat = null;
} else {
    
    var nyesteNotat = localStorage.getItem("nyesteNotatStorage");
}
Vis_NyesteNotat()


function lagListeOverNotater() {
    let a = localStorage.getItem("nyesteNotatStorage")
    let b = 0
    Notat_liste = document.getElementById("Notat_Liste");

    Notat_liste.innerHTML = ""

    console.log("lagListeOverNotater() Kalt");

    while (a > b){
        if (localStorage.getItem("Tittel" + a) === null || localStorage.getItem("Tittel" + a) === "" ) {
            a--
            continue
        } 
        Notat_liste.innerHTML += `<div class="Notat_i_liste" onclick="Vis_Notat(${a})"><h6>${localStorage.getItem("Tittel" + a)}</h6></div>`
        console.log("lagListeOverNotater() Kalt, a er: " + a);
        a--
        console.log("lagListeOverNotater() a er: " + a + " etter endring.");
    }
}
function Vis_Notat(nr) {
    document.getElementById("Notat_Tittel").innerHTML = localStorage.getItem("Tittel" + nr);
    document.getElementById("Notat_Dato").innerHTML = localStorage.getItem("Dato" + nr);
    document.getElementById("Notat_Innhold").innerHTML = localStorage.getItem("Innhold" + nr);

    document.getElementById("Nynotat").style.display = "none";
    document.getElementById("Notat").style.display = "block";
    document.getElementById("Rediger").style.display = "block";

    document.getElementById("Lagre_Knapp").style.display = "none";
    document.getElementById("Lagre_Knapp_Rediger").style.display = "none";
    document.getElementById("Slett_Knapp").style.display = "block";
    localStorage.setItem("NotatNoEr", nr);
    localStorage.setItem("slettnotatnr", nr);
    

}
function slettnotat() {
    var slettnotatnr = localStorage.getItem("slettnotatnr");

    localStorage.removeItem("Tittel" + slettnotatnr);
    localStorage.removeItem("Dato" + slettnotatnr);
    localStorage.removeItem("Innhold" + slettnotatnr);

    document.getElementById("Notat_Tittel").innerHTML = "";
    document.getElementById("Notat_Dato").innerHTML = "";
    document.getElementById("Notat_Innhold").innerHTML = "";
    console.log("Notat " + slettnotatnr + " er slettet");
    
    document.getElementById("PopUps").style.display = "none";
    document.getElementById("SlettPopUp").style.display = "none";
    let i = nyesteNotat

    while (i > 0) {
        if (localStorage.getItem("Tittel" + i) === null || localStorage.getItem("Tittel" + i) === "" ) {
            i--
            continue
        } else {
            Vis_Notat(i)
            break
        }
}
lagListeOverNotater();
}
function Rediger_() {
    document.getElementById("Nynotat").style.display = "block";
    document.getElementById("Notat").style.display = "none";
    document.getElementById("Rediger").style.display = "none";
    document.getElementById("Lagre_Knapp_Rediger").style.display = "block";
    document.getElementById("Lagre_Knapp").style.display = "none";
    nr = localStorage.getItem("NotatNoEr");
   document.getElementById("Tittel").innerHTML = localStorage.getItem("Tittel" + nr);
    document.getElementById("Dato").innerHTML = localStorage.getItem("Dato" + nr);
    document.getElementById("Innhold").innerHTML = localStorage.getItem("Innhold" + nr);
    document.getElementById("Slett_Knapp").style.display = "none";

    
    
    lagListeOverNotater();

}
function Lagre_Rediger() {
    console.log("Lagre_Rediger() Kalt");
    document.getElementById("Nynotat").style.display = "none";
    document.getElementById("Notat").style.display = "block";
    document.getElementById("Rediger").style.display = "block";
    document.getElementById("Lagre_Knapp_Rediger").style.display = "none";

    var nr = localStorage.getItem("NotatNoEr");

    localStorage.setItem("Tittel" + nr, document.getElementById("Tittel").value);
    localStorage.setItem("Dato" + nr, document.getElementById("Dato").value);
    localStorage.setItem("Innhold" + nr, document.getElementById("Innhold").value);

    document.getElementById("Tittel").innerHTML = "";
    document.getElementById("Dato").innerHTML = "";
    document.getElementById("Innhold").innerHTML = "";
    document.getElementById("Slett_Knapp").style.display = "block";

    Vis_Notat(nr);
    console.log("Lagre_Rediger() Ferdig");
}
lagListeOverNotater();
console.log("alt suttet opp");
localStorage.setItem("slettnotatnr", nyesteNotat);

