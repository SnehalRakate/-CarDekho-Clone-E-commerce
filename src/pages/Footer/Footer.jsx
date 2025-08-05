// import React,{useState} from "react";
// import "./Footer.css";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faHeart, faCircleUser} from '@fortawesome/free-solid-svg-icons';
// import { Container, Navbar, Dropdown, DropdownButton, Form, InputGroup, Nav, Button } from 'react-bootstrap';

// const Footer = () => {
//   const [dropdownTitle, setDropdownTitle] = useState('All');
//   const [searchTerm, setSearchTerm] = useState('');

//   const handleSelect = (eventKey) => {
//     setDropdownTitle(eventKey);
//   };

//   const handleInputChange = (e) => {
//     setSearchTerm(e.target.value);
//   };
//   return (
//     <Navbar>
//       <Container fluid>
//         <Navbar.Brand href="#home">
//           <img
//             alt=""
//             src="../src/assets/images/NewsAndReviews/CD-default-logo.svg"
//             className="d-inline-block align-top"
//           />{' '}
//         </Navbar.Brand>
//         <Navbar.Collapse id="navbarScroll">
//           <Nav
//             className="me-auto my-2 my-lg-0"
//             navbarScroll
//           >
//             <Form className="d-flex">
//               <InputGroup className="mb-3">
//               <DropdownButton
//                   variant="outline-secondary"
//                   title={dropdownTitle}
//                   id="input-group-dropdown-1"
//                   onSelect={handleSelect}
//                 >
//                   <Dropdown.Item eventKey="All">All</Dropdown.Item>
//                   <Dropdown.Item eventKey="Used">Used</Dropdown.Item>
//                   <Dropdown.Item eventKey="New">New</Dropdown.Item>
//                 </DropdownButton>
//                 <Form.Control 
//                 placeholder="Search"
//                  aria-label="Text input with dropdown button" 
//                  value={searchTerm}
//                  onChange={handleInputChange} />
//               </InputGroup>
//             </Form>
//           </Nav>
//           <div className="d-flex" style={{ margin: "auto" }}>
//             <div className="language-selector">
//               <select id="language" name="language" defaultValue="en">
//                 <option value="en">English</option>
//                 <option value="hi">हिन्दी</option>
//                 <option value="ta">தமிழ்</option>
//                 <option value="te">తెలుగు</option>
//                 {/* <option value="ma">മലയാളം</option> */}
//                 <option value="ka">ಕನ್ನಡ</option>
//               </select>
//             </div>
//           </div>
//           <div className="d-flex" style={{ margin: "auto" }}>
//             <FontAwesomeIcon icon={faHeart} />
//           </div>
//           <div className="LoginUser">
//             <FontAwesomeIcon icon={faCircleUser} /> Login / Register
//           </div>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

// export default Footer;

// src/Navbar.js
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './Footer.css'; // We'll create this CSS file for styling

const Footer = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img src="path_to_cardekho_logo" alt="Car Dekho Logo" className="brand-icon" />
      </div>
      <div className="navbar-search">
        <select className="dropdown">
          <option value="all">All</option>
          <option value="new">New</option>
          <option value="used">Used</option>
        </select>
        <input type="text" className="search-box" placeholder="Search..." />
        
          <i className="fa fa-search"></i> {/* FontAwesome for search icon */}
       
      </div>
      <div className="navbar-icons">
        <button className="shortlisted-btn">
          <i className="fa fa-heart"></i> {/* FontAwesome for shortlisted items */}
        </button>
        <button className="login-btn">Login/Register</button>
      </div>
    </nav>
  );
}

export default Footer;
