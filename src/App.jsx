
import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth'
import './App.css'
import { auth } from './data/firebase.init';
import { useState } from 'react';


const provider = new GoogleAuthProvider();
const gitProvider = new GithubAuthProvider();

function App() {

  const [user, setUser] = useState(null);

  const handleSignIn = () => {
    signInWithPopup(auth, provider)
      .then(res => {
        // console.log(res.user);
        setUser(res.user)
      })
      .catch(error => {
        console.log('No Data');
      })
  }

  const handleSignOut = () => {
    signOut(auth).then(() => {
      setUser(null);
    })
      .catch(error => {
        console.log(error);
      })
  }

  const handleGithubSignIn = () => {
    signInWithPopup(auth, gitProvider)
    .then(result => {
      console.log(result.user);
      setUser(result.user);
    })
    .catch(error => {
      console.log(error);
    })
  }

  return (
    <>

      <h1>Firebase Sign In & Out</h1>
      {
        user ? <button onClick={handleSignOut}>Sign-Out Gulu-Gulu</button>
          :
          <>
            <button onClick={handleSignIn}>Sign In Gulu-Gulu</button>
            <button onClick={handleGithubSignIn}>Sign In Github</button>
          </>
      }


      {
        user && <div>
          <h3>{user.displayName}</h3>
          <h4>{user.email}</h4>
          <img src={user.photoURL} alt="" />
        </div>
      }


    </>
  )
}

export default App
