import app from "./database/firebase.js";
import {getAuth, 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    sendEmailVerification} 
    from "firebase/auth";

//vincular com o auth da aplicação
const auth = getAuth(app);

// await sendPasswordResetEmail(auth, 
//     "paulo.freitas.nt@gmail.com")

await createUserWithEmailAndPassword(auth, 
    "paulo.freitas.nt@gmail.com", "123456")
    .then((userCredential) => {
        const user = userCredential.user;
        sendEmailVerification(user);
    })
    .catch(error=>{
        console.log(error);
    })

// await signInWithEmailAndPassword(auth, 
//     "paulo@gmail.com", "123456")
//   .then((userCredential) => {
//     const user = userCredential.user;
//     console.log(user)
//   })
//   .catch((error) => {
//     console.log(error)
//   });