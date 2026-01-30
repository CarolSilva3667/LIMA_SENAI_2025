const selectCategoria = document.querySelector("#categoria");
const inputValor = document.querySelector("#valor");
const btnFiltrar = document.querySelector("#filtrar");

const btnMenu = document.querySelector("#btn-menu");
const menuLateral = document.querySelector("#menu-lateral");

btnMenu.addEventListener("click", () => {
    if (menuLateral.style.left === "" || menuLateral.style.left === "-200px") {
        menuLateral.style.left = "0";
    }
    else {
        menuLateral.style.left = "-200px"
    }

    /*console.log(menuLateral.style.left);*/

});

const produto = [
    {
        imagem: "Item 2.jpg",
        nome: "Chevrolet Impala 1959",
        valor: 513.463,
        categoria: 1
    },
    {
        imagem: "Item 3.jpg",
        nome: "Dodge Challenger R/T 440 Six Pack de 1970",
        valor: 295.789,
        categoria: 1
    },
    {
        imagem: "Item 4.jpg",
        nome: "Porsche 911 Turbo S da geração 992",
        valor: 999.985,
        categoria: 2
    },
    {
        imagem: "Item 5.jpg",
        nome: "Impala 1967",
        valor: 200.428,
        categoria: 1
    },
    {
        imagem: "Item 6.jpg",
        nome: "Custom 1987 Dodge RAM W150",
        valor: 454.764,
        categoria: 3
    },
    {
        imagem: "Item 7.jpg",
        nome: "Audi R8",
        valor: 850.645 ,
        categoria: 2
    },
    {
        imagem: "Item 8.jpg",
        nome: "Chevrolet C/K Rounded Line (1973-1991)",
        valor: 985.028 ,
        categoria: 3
    },
    {
        imagem: "Item 9.jpg",
        nome: "Ford F-Series (1973-1979)",
        valor: 583.982 ,
        categoria: 3
    },
    {
        imagem: "Item 10.jpg",
        nome: "Ford F-250",
        valor: 659.421,
        categoria: 3
    },
    {
        imagem: "Item 11.jpg",
        nome: "Lamborghini Huracán",
        valor: 999.421,
        categoria: 2
    },
    {
        imagem: "Item 12.jpg",
        nome: "Koenigsegg One:1",
        valor: 962.783,
        categoria: 2
    }
];

const card = document.querySelector(".box");
const main = document.querySelector("main");

var valormaximo = 0;

produto.forEach((produto) => {
    let novocard = card.cloneNode(true);

    novocard.querySelector("img").src = produto.imagem;
    novocard.querySelector(".nome").innerHTML = produto.nome;
    novocard.querySelector(".valor").innerHTML = "R$ " + produto.valor;
    novocard.querySelector(".categoria").innerHTML = produto.categoria

    main.appendChild(novocard);

    if (produto.valor > valormaximo) {
        valormaximo = Math.round(produto.valor);
    }
});

inputValor.max = valormaximo;

const busca = document.querySelector("#busca");

busca.addEventListener("keyup", () => {
    main.childNodes.forEach((box) => {

        const conteudo = box.innerHTML;

        if (conteudo) {
            const nome = box.querySelector(".nome").innerHTML;

            if (nome.toLowerCase().includes(busca.value.toLowerCase())) {
                box.style.display = "block";
            }
            else {
                box.style.display = "none";
            }
        }
    });
});

btnFiltrar.addEventListener("click", (event) => {
    event.preventDefault();

    const catSel = selectCategoria.value; 
    const valSel = inputValor.value;

    main.childNodes.forEach((box) => {
        if (box.innerHTML) {
            const boxCat = box.querySelector(".categoria").innerHTML;
            const valBox = Number(box.querySelector(".valor").innerHTML.split(" ")[1]);
            //valBox => "400";

            // if (catSel === 0 && valSel == 0) {
            //     box.style.display = "block";
            // }
            
            if((boxCat === catSel || catSel == 0) && (valSel == 0 || valBox <= valSel)) {
                box.style.display = "block";
            }
            else {
                box.style.display = "none";
            }
        }

    });
});

inputValor.addEventListener("change", () => {
    document.querySelector("#spVal").innerHTML = "R$" + inputValor.value;
});