function clickBoton(){
    const respuestas = [
        "NO TIENES FUTURO",
        "Nunca vas a lograr lo que quieres",
        "Tu mama no te quiere y nunca te queria",
        "Tu perro va encontrar otro dueño. Mucho mejor que tu.",
        "SIEMPRE VAS A TRABAJAR Y NUNCA TE VAN A PAGAR!!",
        "Nunca vas a tener amigos",
        "Tu papa te queria dejar :-D ",
        "NUNCA VAS A VER UNICORNS!!",
        "Tu gato no te quiere",
        "NO TIENES FUTURO..",
        "PARA QUE LO QUIERES SABER ?",
        "OTRA VEZ",
        "No te lo voy a decir porque me caes mal",
        "No.",
        "Santa Clause no existe. Y shrek tampoco",
        "Toda tu vida es una gran mentira. Una ilusion que va terminar mas pronto de lo que crees",
        "Todo va estar bien. FELICIDADES!!",
        "La agua siempre se va acabar justo cuando tienes sed",
        "Tus amigos siempre te van a dar spoilers de tus peliculas/serias favoritas",
        "Desde este momento, cada vez que te toman foto vas estornudar",
        "Vas a ser pelon",
        "Tu salario va ser 2 pesos anuales, por 14 horas de trabajo cada dia. DE NADA.",
        "MMMMM, Toma un consejo amoroso de Romain",
        "Vas a reprobar la secundaria, y te vas a quedar en IMANTI POR SIEMPRE!!",
        "..."
    ];
    const numeroAleatorio = Math.floor(Math.random()*respuestas.length);
    document.getElementById("respuesta").textContent=respuestas[numeroAleatorio];
}  