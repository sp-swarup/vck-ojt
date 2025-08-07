import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const CoursesPage = () =>{
    return(
      <>
        <div className="body"> 
            <Header/>
              <div className="innerbd">
        <h1 className="head1">Our Academic Programs</h1>
        <div className="hm3">
        <p>
          Vivekanand College offers a comprehensive range of undergraduate and postgraduate programs
           designed to equip students with the knowledge and skills demanded by today's dynamic global 
           landscape. Our curriculum is regularly updated to reflect industry trends and academic advancements.
        </p>
        <br></br>
        <h2>Discover Campus Life</h2>
        <br></br>
        <div>
        <video  className="v1" controls>
        <source src="video/college-tour-FAmcnyfF.mp4"></source>
        </video>
        <p>Get a glimpse of the vibrant academic and social life at Vivekanand College</p>
        </div>
        <br></br>
        <div>
        <h2>Undergraduate Programs (UG)</h2>
        <ul>
          <li>**Bachelor of Science (B.Sc.)**</li>
          <ul>
            <li>Computer Science (3 years)</li>
            <li>Information Technology (3 years)</li>
            <li>Biotechnology (3 years)</li>
          </ul>
          <li>**Bachelor of Commerce (B.com)**</li>
          <ul>
            <li>Accounting & Finance (3 years)</li>
            <li>Banking & Insurance (3 years)</li>
          </ul>
          <li>**Bachelor of Arts (B.A)**</li>
          <ul>
            <li>English Literature (3 years)</li>
            <li>Psychology (3 years)</li>
          </ul>
        </ul>
        </div>
        <h2>Postgraduate Programs (PG)</h2>
        <ul>
          <li>**Master of Science (M.Sc.)**</li>
          <ul>
            <li>Compurter Science (2 years)</li>
            <li>Information Technology (2 years)</li>
          </ul>
          <li>**Master of Commerce (M.com) (2 years)**</li>
          <li>**Master of Arts (M.A)** (2 years)</li>
        </ul>
        <h2>Program Details & Fee Structure (Annual)</h2>
        <table className="tab1">
        <tr>
          <th>Program <br></br>
              Type</th>
          <th>Course Name</th>
          <th>Duration</th>
          <th>Annual Fee<br></br>
              (INR)</th>
          <th>Eligibility</th>
        </tr>
        <tr>
          <td>UG</td>
          <td>B.Sc. Computer Science</td>
          <td>3 Years</td>
          <td>85,000</td>
          <td>10+2 with PCM (50%)</td>
        </tr>
        <tr>
          <td>UG</td>
          <td>B.Com. Accounting & Finance</td>
          <td>3 Years</td>
          <td>70,000</td>
          <td>10+2 Commerce (45%)</td>
        </tr>
        <tr>
          <td>PG</td>
          <td>M.Sc. Information Technology</td>
          <td>2 Years</td>
          <td>95,000</td>
          <td>B.Sc IT/CS (50%)</td>
        </tr>
        </table>
        
        <h2>Specialized & Vocational Courses</h2>
        <p>
          In addition to traditional degree programs, we offer various certificate and diploma courses in areas
          like Digital Marketing, Web Development, Data Analytics, and Soft Skills Development, providing 
          specialized training for career enhancement.
        </p>
        <p className="p1">Have questions about s specific course?</p>
        <Link className="but1" to="/contact">Inquire About Courses</Link>
        </div>
        </div>
        <Footer/>
        </div>
      </>
    );
}
export default CoursesPage;