const produits = [ 
{ nom: "Clavier", prix: 250, stock: 10 }, 
{ nom: "Souris", prix: 120, stock: 0 }, 
{ nom: "Écran", prix: 1800, stock: 5 }, 
{ nom: "Casque", prix: 350, stock: 8 }, 
{ nom: "Webcam", prix: 450, stock: 0 } 
];

function parcourirProduits(produits, callback){
    for(let produit of produits){
        callback(produit);
    }
}

function afficherProduit(produit){
    console.log(produit);
}

function afficherSiDisponible(produit){
    if(produit.stock>0){
        console.log("dispo",produit);
    }
}

function afficherAvecReduction(produit){
    console.log("les prix après réduction : " + produit.prix*0.1);
}

parcourirProduits(produits,afficherProduit);
parcourirProduits(produits,afficherSiDisponible);
parcourirProduits(produits,afficherAvecReduction);


function  filtrerProduits(produits, condition){
    let newtab = [];
    for(let produit of produits){
        if(condition(produit)){//verifier s'il existe
            newtab.push(condition(produit));}
    }
    return newtab;
}

function dispo (produit){
    if(produit.stock>0){
        return produit;
    }
}

function cheap (produit){
    if(produit.prix<=500){
        return produit;
    }
}

function estRepture (produit){
    if(produit.stock<=0){
        return produit;
    }
}

console.log(filtrerProduits(produits,dispo));
console.log(filtrerProduits(produits,cheap));
console.log(filtrerProduits(produits,estRepture));


console.log("\n\n\n");

function transformerProduits(produits, callback){
    let newtab =[];
    for(let i=0;i<produits.length;i++){
        newtab.push(callback(produits[i]));
    }
    return newtab;
}
function getName(i){
    return i.nom;
}
function afterReduction(produit){
    return produit.prix-produit.prix*0.2;
}
function valeurStock(produit){
    return produit.prix*produit.stock;
}

console.log(transformerProduits(produits,getName));
console.log(transformerProduits(produits,afterReduction));
console.log(transformerProduits(produits,valeurStock));


function filtrage1(produits){
    let newtab = [];
    for(let produit of produits){
        if(produit.stock<=0)
            newtab.push(produit);
    }
    return newtab;
}
console.log(filtrage1(produits));

let filtrage2 = function(produits){
    let newtab = [];
    for(let produit of produits){
        if(produit.stock<=0)
            newtab.push(produit);
    }
    return newtab;
}
console.log(filtrage2(produits));

let filtrage3 =(produits)=>{
    let newtab = [];
    for(let produit of produits){
        if(produit.stock<=0)
            newtab.push(produit);
    }
    return newtab;
}
console.log(filtrage3(produits));

console.log(produits
    .filter(produit=> produit.stock>0 && produit.prix)
    .map(produit => produit.nom)//map transforme les produits en nom
);


