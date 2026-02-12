const contenedor=document.getElementById("contenedor")
const boton=document.getElementById("miBoton")
let estado=false
function cambiarTema(){ 
    
    if(estado==true){
    
         contenedor.classList.add("tema_oscuro") 
         boton.classList.add("tema_oscuro_boton") 
    }
    else {
         contenedor.classList.remove("tema_oscuro")    
         boton.classList.remove("tema_oscuro_boton")    
    }
    estado=!estado
}