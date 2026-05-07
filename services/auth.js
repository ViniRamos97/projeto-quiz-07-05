import { auth } from "./firebase.js";

import {
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const googleBtn = document.getElementById("googleLogin");
const githubBtn = document.getElementById("githubLogin");

googleBtn.addEventListener("click", async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);

    alert("Login Google realizado!");
    
    console.log(result.user);

    window.location.href = "../views/home.html";

  } catch (error) {
    console.log(error);
  }
});

githubBtn.addEventListener("click", async () => {
  try {
    const result = await signInWithPopup(auth, githubProvider);

    alert("Login GitHub realizado!");

    console.log(result.user);

    window.location.href = "../views/home.html";

  } catch (error) {
    console.log(error);
  }
});