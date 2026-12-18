import NavBar from "./componments/navbar/NavBar.js";
import Intro from "./componments/intro/intro.js";
import Skills from "./componments/skills/skills.js";
import Projects from "./componments/Projects/projects.js";
import Education from "./componments/Education/education.js";
import Work from "./componments/WorkExperience/workexperience.js";
import Footer from "./componments/Footer/footer.js";
import Contact from "./componments/Contact/Contact.js";
import "./style.css";

function App() {
  return (
    <div className="App">
      <a className="skip-link" href="#intro">Skip to content</a>
      <NavBar />
      <main>
        <Intro />
        <Work />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
export default App;
