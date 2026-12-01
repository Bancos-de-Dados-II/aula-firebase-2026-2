import app from "./database/firebase.js";
import {getAuth, 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword} 
    from "firebase/auth";

//vincular com o auth da aplicação
const auth = getAuth(app);

// await createUserWithEmailAndPassword(auth, 
//     "paulo@gmail.com", "123456")

await signInWithEmailAndPassword(auth, 
    "paulo@gmail.com", "123456")
  .then((userCredential) => {
    const user = userCredential.user;
    console.log(user)
  })
  .catch((error) => {
    console.log(error)
  });