"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import "./footer.css";
import ContactForm from "./ContactForm";

export default function Footer() {
  const pathName = usePathname();

  return (
    <div id="footer" className="max-w-[100vw] !px-[10%] ">
      <div id="footer_contact" className="footer_section">
        <div id="footer_disclaimer" className="footer_section">
          <Link href="/privacy" target="blank">
            <p
              style={{
                fontSize: "12px",
                textDecoration: "underline",
              }}
            >
              View Privacy Policy
            </p>
          </Link>
          <p>
            *This website does not use cookies, web beacons, or other tracking
            technologies.
          </p>

          <p>
            © Copiright 2025 S. Altavista <br></br>All Rights Reserved.
          </p>
        </div>
      </div>
      {pathName != "/contact" && (
        <div className="w-full ">
          <h1 className="text-white border-t-1">Get in touch</h1>
          <ContactForm />
        </div>
      )}
    </div>
  );
}
