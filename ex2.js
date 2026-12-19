function fraisCarte(montant){
    console.log("les frais qui doivent être payés : " ,montant*0.02 );
    return  montant+montant*0.02;
}
function fraisWallet(montant){
    console.log("les frais qui doivent être payés : " , montant*0.01);
    return  montant+montant*0.01;
}
function fraisLivraison(montant){
    console.log("les frais qui doivent être payés : 20dh ");

    return montant+20;
}
function virementBancaire(montant){
    console.log("payement sans frais !");
    return montant;
}

function effectuerPaiement(montant, calculerFrais , confirmation){
    console.log("le montant originale est : " +montant);
    if(montant>0){
        let total = calculerFrais(montant);
        if(confirmation)
            confirmation(total);
    }
    else{
        alert("montant invalide");
    }
}

function confirmerEmail(total){
    console.log("msg par email : le montant totale sera :", total);
}
function confirmerSMS(total){
    console.log("msg par SMS : le montant totale sera :", total);
}
effectuerPaiement(1000, fraisCarte); 
effectuerPaiement(1000, fraisWallet); 
effectuerPaiement(1000, fraisLivraison); 
effectuerPaiement(1000, virementBancaire); 

console.log("\n\n\n\n");

effectuerPaiement(1000, fraisCarte, confirmerEmail); 
effectuerPaiement(500, fraisWallet, confirmerSMS); 

console.log("\n\n\n\n");

let calculerFrais =function(montant, frais){
    return montant+montant*frais;
}
let confirmerPaiement = (total)=>console.log("le total qui doit être payé est : ", total);
// ici j'applique le hostinng , utiliser total sans être declaré encore
let total = calculerFrais(7000,10);
confirmerPaiement(total);