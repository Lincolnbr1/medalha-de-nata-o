function medalhas() {
    var t1 = Number(document.getElementById("t1").value);
    var t2 = Number(document.getElementById("t2").value);
    var t3 = Number(document.getElementById("t3").value);
    var saida = document.getElementById("saida");

    if (t1 === "" || t2 === "" || t3 === "") {
        saida.innerHTML = "Por favor, preencha todos os tempos!";
        return;
    }

    var ouro, prata, bronze;

    // Comparações simples
    if (t1 < t2 && t1 < t3) {
        ouro = 1;
        if (t2 < t3) {
            prata = 2;
            bronze = 3;
        } else {
            prata = 3;
            bronze = 2;
        }
    } else if (t2 < t1 && t2 < t3) {
        ouro = 2;
        if (t1 < t3) {
            prata = 1;
            bronze = 3;
        } else {
            prata = 3;
            bronze = 1;
        }
    } else {
        ouro = 3;
        if (t1 < t2) {
            prata = 1;
            bronze = 2;
        } else {
            prata = 2;
            bronze = 1;
        }
    }

    saida.innerHTML = "Ouro: Nadador " + ouro + "<br>" +
                      "Prata: Nadador " + prata + "<br>" +
                      "Bronze: Nadador " + bronze;
}