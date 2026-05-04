// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js"
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  query, 
  where, 
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js"

// CONFIG FIREBASE
const firebaseconfig = {
  apiKey: "AIzaSyDf84tuPbEIrQ4b2jcU0MeXjg4OY3kE-yU",
  authDomain: "insancemerlang-7c3fb.firebaseapp.com",
  projectId: "insancemerlang-7c3fb",
  storageBucket: "insancemerlang-7c3fb.firebasestorage.app",
  messagingSenderId: "775357332019",
  appId: "1:775357332019:web:25b794ac39eceb84f00146",
  measurementId: "G-2T6Q5VM932"
}

const app = initializeApp(firebaseconfig)
const db = getFirestore(app)
const tanamancollection = collection(db, "tanaman")

// fungsi untuk login
export async function login() {
  const Username = document.getElementById("Username").value
  const Password = document.getElementById("Password").value
  
  const q = query(
    collection(db, "Users"),
    where("Username", "==", Username),
    where("Password", "==", Password)
  )
  
  const querySnapshot = await getDocs(collection(db, "Users"))
  
  let ketemu = false
  
  querySnapshot.forEach((doc) => {
    const data = doc.data()
    
    if (data.Username === Username && data.Password === Password) {
      ketemu = true
    }
  })
  
  if (ketemu) {
    // simpan status login di localStorage
    localStorage.setItem("isLogin", "true")
    
    document.getElementById("status").innerText = "Login berhasil"
    // redirect
    window.location.href = "admin.html"
  } else {
    document.getElementById("status").innerText = "Username atau Password salah"
  }
}
//fungsi untuk logout
export function logout() {
  // hapus status login dari localStroge
  localStorage.removeItem("islogin")
  
  // redirect ke halaman login
  window.location.href = "login.html"
}
