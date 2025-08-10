function calcularArea(event){
 event.preventDefault(); 

 const base = parseFloat(document.getElementById('base').value); 

 const altura = parseFloat(document.getElementById('altura').value);

 if(isNaN(base) || isNaN(altura)){
    swal.fire({
        tittle: "Por favor ingresa todos los numeros",
        icon: "warning"
    });
    return;
 } 

 const area = base * altura; 

 swal.fire({
    title: "El area del rectangulo es: " + area,
    icon: "success"
 });
} 

function Limpiar(){
    document.getElementById("base").value = ""
    document.getElementById("altura").value = ""
}