import React from 'react'
import { FaLinkedin } from "react-icons/fa";import { FaGithubSquare } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { IoMdMail } from "react-icons/io";
import { SiCodingninjas } from "react-icons/si";

const Contacts = () => {
  return (
    <>
      <div className="container contacts" id='contacts'>
        <h1>CONTACT ME</h1>
        <div className="contact-icon"
          data-aos="zoom-in-up"
          data-aos-duration="1000"
        >
          <a href = "https://www.linkedin.com/in/beauty11/" target="_blank" className="items">
            <FaLinkedin className='icons'/>
          </a>
          <a href="https://github.com/beautysingh25" target="_blank" className="items">
            <FaGithubSquare className='icons' />
          </a>
          <a href="https://leetcode.com/u/leet2511/" target="_blank" className="items">
            <SiLeetcode className='icons'/>
          </a>
          <a href="mailto:beautykumari159357@gmail.com" target="_blank" className="items">
            <IoMdMail className='icons'/>
          </a>
          <a href="https://www.naukri.com/code360/profile/beautysingh" target="_blank" className="items">
            <SiCodingninjas className='icons'/>
          </a>
        </div>
      </div>
    </>
  )
}

export default Contacts
