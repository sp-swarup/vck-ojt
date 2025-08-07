import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const HomePage = () =>{
     return(

    <>
       <div class="body" >
            <Header/>
            <div className="innerbd" >
            <div id="hm1">
              <div id="heading">
      <h1 className="hm">Welcome to Vivekanand College!</h1>
      <br></br>
      <p className="hm2">Your journey to excellence starts here.</p>
      <Link className="but2"  to="/admission">Apply Now!</Link>
      </div>
      </div>
      <div className="hm3">
        <div>
      <p><b>Vivekanand College</b>is a premier educational institution dedicated to fostering academic
        excellence, innovation, and holistic development. Established in [Year of Establishment, e.g., 1980],
        we have proudly served generations of students, empowering them to achieve their full potential.
      </p>
      <p>
        At Vivekanand College, we believe in a vibrant learning environment that extends beyond textbooks.
        Our state-of-the-art facilities, experienced faculty, and diverse student community create a unique
        ecosystem where curiosity thrives and future leaders are shaped.
      </p>
      </div>
      <h2>Why Choose Vivekanand College?</h2>
      <ul>
        <li><b>Legacy of Excellence:</b>Decades of commitment to quality education.</li>
        <li><b>Experienced Faculty: </b>Learn from renowned experts and passionate educators.</li>
        <li><b>Modern Facilities:</b> Well-equipped labs, expansive library, and comfortable campus.</li>
        <li><b>Holistic Development:</b> Focus on co-curricular activities, sports, and community service.</li>
        <li><b>Strong Placements:</b>Excellent career opportunities with leading companies.</li>
      </ul>
      <h2>Campus Life & Facilities</h2>
        <div>
      <img src="images/vck.jpeg" height="350px" width="425px"></img>
      <img src="images/campus.jpg" height="350px" width="425px"></img> 
      </div>
      <div>
      <p>Explore our vibrant campus and state-of-the-art facilities designed to enhance your learning experience and personal growth.</p>
      <p className="p1"> Ready to start your journey with us?</p>
      <Link className="but1" to="/courses">Explore Courses</Link>
      </div>
      </div>
      </div>
      <Footer/>  
        </div> 
    </>
      );
}
export default HomePage;