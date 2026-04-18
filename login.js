function registrar() {
  let user = document.getElementById("usuario").value;
  let pass = document.getElementById("password").value;

  if (user === "" || pass === "") {
    M.toast({html: "Completa todos los campos"});
    return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  let existe = usuarios.find(u => u.user === user);

  if (existe) {
    M.toast({html: "El usuario ya existe"});
    return;
  }

  usuarios.push({ user: user, pass: pass });

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  M.toast({html: "Registro exitoso"});
}

function login() {
  let user = document.getElementById("usuario").value;
  let pass = document.getElementById("password").value;

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  let valido = usuarios.find(u => u.user === user && u.pass === pass);

  if (valido) {
    localStorage.setItem("usuarioActivo", user);
    M.toast({html: "Bienvenido " + user});
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  } else {
    M.toast({html: "Datos incorrectos"});
  }
}