const url = "http://localhost:3000/clientes";
let editando = false;
let idEditar = null;

//Cargar clientes al inicio
document.addEventListener("DOMContentLoaded", cargarClientes);

//Guardar o editar
document.getElementById("formCliente").addEventListener("submit", async (e) =>{
    e.preventDefault();

    const datos = {
        nombre: nombre.value,
        telefono: telefono.value,
        correo: correo.value,
        empresa: empresa.value,
    };

    if (editando){
        await fetch(`${url}/${idEditar}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
    });
    editando = false;
    idEditar = null;
} else {
  await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(datos),
});
}
formCliente.rest();
cargarClientes();

});

//obtener y mostrar clientes
async function cargarClientes() {
const res = await fetch(url);
const clientes = await res.json();
 tablaClientes.innerHTML ="";

 clientes.forEach(c => {
    tablaClientes.innerHTML += `
    <tr>
    <td>${c.nombre}</td>
    <td>${c.telefono}</td>
    <td>${c.correo}</td>
    <td>${c.empresa}</td>
    <td>
    <button onclick="editar(${c.id}, '${c.nombre}', '${c.telefono}', '${c.correo}', '${c.empresa}')">Editar</button>
    <button onclick="eliminar(${c.id})">Eliminar</button>
    </td>
    </tr>
    `;
});
}

// Activar edicion
 
function editar(id, nombreC, telC, correoC, empresaC) {
nombre.value = nombreC;
telefono.value = telC;
correo.value = correoC;
empresa.value = empresaC;
editando = true;
idEditar = id;
}
// Eliminar cliente
async function eliminar(id) {
await fetch(`${url}/${id}`, { method: "DELETE" });
cargarClientes();
}