const loginBtn = document.getElementById("login");
const msg = document.getElementById("msg");

loginBtn.addEventListener("click", () => {

  let password = document.getElementById("pass").value;

  if(password === "admin"){
    msg.innerText = "✅ Login Successful";
    msg.style.color = "green";
  }else{
    msg.innerText = "❌ Wrong Password";
    msg.style.color = "red";
  }

});