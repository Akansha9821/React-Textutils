import Navbar from "./components/Navbar";
import Forms from "./components/Forms";


function App() {
  return (
    <>
      <Navbar title="TextUtils"/>
      <div className="container my-3"> 
        <Forms />
      </div>
    </>
  );
}


export default App;
