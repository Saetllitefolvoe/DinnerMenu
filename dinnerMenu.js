
// 1. Preguntar al usuario cual es la hora actual: de ahi proponer desayuno comida o cena
// 1.1 (Especificar en que formato el usuario debe dar la hora HH o HH/MM) 
// 2. Cuando el usuario responde la hora, se devuelve el menu correspondiente a esa hora 
// 3. Se muestra el menú correspondiente que debe tener tres opciones, PRIMERO, SEGUNDO POSTRE, y sus respectivas 3 opciones para cada plato
// 4. El usuario acepta, y tiene que escoger el plato que debe de elegir, para el primero, segundo y postre 
// 5. Se muestra el tipo de plato (Ej: Primero), y se le tienen que mostrar las tres opciones junto con sus respectivos precios 
// 6. El usuario escribe la opcion que deseea, pero si escribe una opción que no aparece, le salta una ventana que dice 'Oops, esa opcion no está disponible, pruebe otra' (Error managing, gestionar ese error que puede hacer el cliente) bucle while *
// 6.1 Las opciones deben aceptar que se escriba el plato en mayusculas y en minúsculas como también la primera letra en mayusculas y el resto en minúsculas 
// 7. Tras elegir la opción deseeada, se debe mostrar un mensaje -aleatorio- (utilizar función aleatoria) ej: Buena elección 
// 8. Al finalizar de elegir el primer plato (con sus tres opciones), el segundo (con sus tres opciones) y el postre (con sus tres opciones), se debe dar a elegir un extra, el cual no aparece propuesto en el menu.
// 8.1 Este menu de extras debe mostrar otras 3 opciones extras, con sus precios y al elegir el extra se debe mostrar un mensaje aleatorio
// 9. Tanto eligiendo el extra como no eligiéndolo, se debe mostrar al usuario todo lo que ha elegido para comer, con sus respectivos precios a modo de factura. 

// En resumen, tengo que poder proponer 3 menus distintos dependiendo de la hora, ofrecer 3 platos con 3 opciones con cada menu, ofrecer un extra, felicitar al usuario con un comentario aleatorio tras su elección cada uno de los 3 platos, y mostrar una factura final con el precio da cada plato sumado al final. 
// Debo crear 3 menus, con 3 platos y 3 opciones para cada plato + mensajes aleatorios tras la elección de platos + una sección de extra para cada tipo de menú, la cual también va a contener 3 opciones. 

// Utilizar condicionales, bucles, colecciones para los menus, funciones de mensajes aleatorios, ventanas emergentes, ventanas emergentes que esperan datos, funciones de suma de valores para la factura 



// Pedir la hora

let queHora = prompt("Bienvenido! ¿Me podría decir qué hora es? HH ");

let hora = Number(queHora);

if (hora >= 6 && hora <= 12) {
    alert("Vamos a ofrecerte el menú desayuno");
} else if (hora >= 13 && hora <= 16) {
    alert("Vamos a ofrecerte el menú comida");
} else if (hora >= 19 && hora <= 23) {
    alert("Vamos a ofrecerte el menú cena");
} else {
    alert("La cocina no está abierta a esta hora, lo sentimos");
    throw new Error("Cocina cerrada");
}

// Menu desayuno

const desayuno = {
    primero: [
        {nombre: "café filtro", precio: 3}, 
        {nombre: "flat white", precio: 4}, 
        {nombre: "té", precio: 3}
    ],
    segundo: [
        {nombre: "tostadas con mantequilla", precio: 5}, 
        {nombre: "pintxo tortilla", precio: 3}, 
        {nombre: "croissant", precio: 2}
    ], 
    postre:  [
        {nombre: "plátano", precio: 2}, 
        {nombre: "zumo de naranja", precio: 4},  
        {nombre: "manzana", precio: 3}
    ]
}

const desayunoExtra = {
    extra: [
        {nombre: "refill café", precio: 1}, 
        {nombre: "refill zumo", precio: 1},  
        {nombre: "refill té", precio: 1} 
    ]
};

// Mensajes aleatorios

const mensajes = [
  "¡Buena elección!",
  "¡Excelente decisión!",
  "¡Te va a encantar!",
  "¡Gran elección!",
  "¡Eso suena delicioso!"
];

function mensajeRandom() {
    return mensajes[Math.floor(Math.random() * mensajes.length)];
}



// Muestra de menu

function mostrarMenuCompleto(menu) {

    let texto = "";

    texto += "PRIMERO:\n";
    for (let p of menu.primero) {
        texto += p.nombre + " - " + p.precio + "€\n";
    }

    texto += "\nSEGUNDO:\n";
    for (let p of menu.segundo) {
        texto += p.nombre + " - " + p.precio + "€\n";
    }

    texto += "\nPOSTRE:\n";
    for (let p of menu.postre) {
        texto += p.nombre + " - " + p.precio + "€\n";
    }

    alert(texto);
}

mostrarMenuCompleto(desayuno);

// Elección plato

function elegirPlato(menu, tipo) {

    let mensaje = "Opciones de " + tipo + ":\n";

    for (let plato of menu) {
        mensaje += plato.nombre + " - " + plato.precio + "€\n";
    }

    let valido = false;
    let eleccion;

    while (!valido) {
        eleccion = prompt(mensaje + "\nElige un " + tipo + ":");

        if (eleccion === null) {
            alert("Pedido cancelado");
            return null;
        }

        valido = menu.some(plato =>
            plato.nombre.toLowerCase() === eleccion.toLowerCase()
        );

        if (!valido) {
            alert("Oops, esa opción no está disponible...");
        }
    }

    alert(mensajeRandom());

    return menu.find(plato =>
        plato.nombre.toLowerCase() === eleccion.toLowerCase()
    );
}



let primeroElegido = elegirPlato(desayuno.primero, "primero");
let segundoElegido = elegirPlato(desayuno.segundo, "segundo");
let postreElegido = elegirPlato(desayuno.postre, "postre");

// extra

let mensajeExtra = "Opciones de extra:\n";

for (let plato of desayunoExtra.extra) {
    mensajeExtra += plato.nombre + " - " + plato.precio + "€\n";
}

alert(mensajeExtra);

let quiereExtra = prompt("¿Quieres un extra? (si / no)");

if (quiereExtra) {
    quiereExtra = quiereExtra.toLowerCase();
}

let extraElegido = null;

if (quiereExtra === "si") {
    extraElegido = elegirPlato(desayunoExtra.extra, "extra");
} else {
    alert("Perfecto, seguimos con la cuenta");
}

// Factura 

let sumaTotal = 
    primeroElegido.precio +
    segundoElegido.precio +
    postreElegido.precio;

if (extraElegido) {
    sumaTotal += extraElegido.precio;
}

let factura = "TU PEDIDO:\n\n";

factura += "Primero: " + primeroElegido.nombre + " - " + primeroElegido.precio + "€\n";
factura += "Segundo: " + segundoElegido.nombre + " - " + segundoElegido.precio + "€\n";
factura += "Postre: " + postreElegido.nombre + " - " + postreElegido.precio + "€\n";

if (extraElegido) {
    factura += "Extra: " + extraElegido.nombre + " - " + extraElegido.precio + "€\n";
} else {
    factura += "Extra: ninguno\n";
}

factura += "\nTOTAL: " + sumaTotal + "€";

alert(factura);
