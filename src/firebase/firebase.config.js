import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAyfwqPyq4WUxLXSim2ub0K-w7H4FiFIkY",
  authDomain: "bookverse-app-ef5f0.firebaseapp.com",
  projectId: "bookverse-app-ef5f0",
  storageBucket: "bookverse-app-ef5f0.firebasestorage.app",
  messagingSenderId: "795213994506",
  appId: "1:795213994506:web:79d8552a2c3bf5ddce1df3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;
