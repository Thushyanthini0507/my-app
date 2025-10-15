// import "./App.css";
// import StudentProfile from "./components/StudentProfile";

// function App(props) {
  
//   return (
//     <>
//      <StudentProfile name="Thusi" email="abc@gmail.com"  />
//     </>
//   );
// }

// export default App;


// props

import "./App.css";
import StudentProfile from "./components/StudentProfile";
function App() {
  return (
    <>
      <StudentProfile name="Thusi" email="thusi@gmail.com" isPresent="true" />
      <StudentProfile name="abc" email="abc@gmail.com" />
      <StudentProfile name="def" email="efg@gmail.com" isPresent="true" />
      <StudentProfile name="ghi" />
    </>
  );
}

export default App;