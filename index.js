import app from "./database/firebase.js";
import {getAuth, 
    createUserWithEmailAndPassword} 
    from "firebase/auth";

//vincular com o auth da aplicação
const auth = getAuth(app);

await createUserWithEmailAndPassword(auth, 
    "paulo@gmail.com", "123456")