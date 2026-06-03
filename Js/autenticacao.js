const senha = document.getElementById("senha");
const toggle = document.getElementById("toggleSenha");

toggle.addEventListener("click", () => {
    senha.type = senha.type === "password" ? "text" : "password";
});
