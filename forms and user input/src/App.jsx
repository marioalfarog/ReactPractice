import Header from './components/Header.jsx';
import Signup from './components/Signup.jsx';
import StateLogin from './components/StateLogin.jsx'
import RefLogin from './components/RefLogin.jsx';

function App() {
  return (
    <>
      <Header />
      <main>
        <StateLogin />
        {/* <Signup /> */}
        {/* <RefLogin /> */}
      </main>
    </>
  );
}

export default App;
