import React from "react";
import { Link } from "react-router-dom";
import TrelliscoLogo from "../assets/Trellisco logo 2.png";
import "./Footer.scss";

const PAGE_LINKS = [
  { label: "Home", path: "/" },
  { label: "Blog", path: "/blog" },
  { label: "Contact Us", path: "/contact" },
];

const PRODUCT_LINKS = [
  { label: "Trellisco HRMS", href: "https://trelliscoerp.com/HRMS/" },
  { label: "Trellisco CRM", href: "https://trelliscoerp.com/CRM/" },
  { label: "Trellisco IMS", href: "https://trellisco.in/" },
];

// replace # with your real profile links
const SOCIALS = [
  { label: "Email", href: "mailto:enquiry@trellisco.in" },
  { label: "Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div>
            <a className="footer__logo" href="/">
              <img src={TrelliscoLogo} alt="Trellisco" />
            </a>
          </div>

          <div>
            <h3>Company</h3>
            <ul>
              {PAGE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Products</h3>
            <ul>
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Socials</h3>
            <ul>
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href}>{s.label} <span aria-hidden="true">↗</span></a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__offices">
          <address>
            <h3>Head office</h3>
            <p>IMCB Solutions LLP</p>
            <p>
              Capkon City, NH 66 Bypass,
              <br />
              Calicut, Kerala
            </p>
            <p>
              <a href="tel:+917591907003">+91 7591 907 003</a>
              <br />
              <a href="tel:+917594820733">+91 7594 820 733</a>
            </p>
          </address>

          <address>
            <h3>Office</h3>
            <p>
              Cyber Vibe Technologies
              <br />
              Business Tower, Sharjah Corniche, UAE
            </p>
            <p>
              <a href="tel:+971507079358">+971 50 707 9358</a>
            </p>
          </address>

          <div>
            <h3>Branches</h3>
            <p>Wayanad, Calicut, Thrissur, Kottayam, Kannur</p>
            <h3>Reach us</h3>
            <p>
              <a href="https://trelliscoerp.com">trelliscoerp.com</a>
              <br />
              <a href="mailto:enquiry@trellisco.in">enquiry@trellisco.in</a>
            </p>
          </div>
        </div>

        <p className="footer__bottom">
          © {new Date().getFullYear()} Trellisco. All rights reserved.
        </p>

        <img src={TrelliscoLogo} alt="" aria-hidden="true" className="footer__watermark" />
      </div>
    </footer>
  );
}