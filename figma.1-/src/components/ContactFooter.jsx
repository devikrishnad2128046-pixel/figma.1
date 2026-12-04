import {
  Mail,
  Phone,
  MapPin,
  Send,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function ContactFooter() {
  return (
    <section className="relative w-full overflow-hidden bg-[#092F49]">

      {/* WHITE BACKGROUND ABOVE FOOTER */}
      <div className="absolute top-0 left-0 w-full h-[160px] bg-white" />

      <div className="relative z-10">

        {/* CONTACT SECTION */}
        <div className="max-w-[1060px] w-[83%] mx-auto pt-[10px]">

          <div className="grid grid-cols-1 md:grid-cols-[43.5%_56.5%] min-h-[305px] shadow-sm">

            {/* LEFT BLUE CONTACT DETAILS */}
            <div className="bg-gradient-to-br from-[#29ADD0] to-[#1599BC] text-white px-8 py-10 md:px-[30px] md:py-[42px]">

              <h2 className="text-[22px] md:text-[21px] leading-[1.05] font-bold">
                Have Questions?
                <br />
                Get in Touch
              </h2>

              <p className="text-[10px] leading-[1.6] text-white/85 mt-3 max-w-[220px]">
                Have questions or need help with
                LaundryBin? Send us a message and
                our team will get back to you shortly.
              </p>

              {/* EMAIL */}
              <div className="flex items-center gap-2 mt-5">

                <div className="w-[23px] h-[23px] rounded-md bg-white/15 flex items-center justify-center shrink-0">
                  <Mail size={13} />
                </div>

                <div>
                  <p className="text-[9px] text-white/90">
                    Email Us At
                  </p>
                  <p className="text-[9px] font-medium">
                    support@laundrybin.com
                  </p>
                </div>

              </div>

              {/* PHONE */}
              <div className="flex items-center gap-2 mt-3">

                <div className="w-[23px] h-[23px] rounded-md bg-white/15 flex items-center justify-center shrink-0">
                  <Phone size={13} />
                </div>

                <div>
                  <p className="text-[9px] text-white/90">
                    Call Support
                  </p>
                  <p className="text-[9px] font-medium">
                    +91 9877 666554
                  </p>
                </div>

              </div>

              {/* LOCATION */}
              <div className="flex items-center gap-2 mt-3">

                <div className="w-[23px] h-[23px] rounded-md bg-white/15 flex items-center justify-center shrink-0">
                  <MapPin size={13} />
                </div>

                <div>
                  <p className="text-[9px] text-white/90">
                    Main Office
                  </p>
                  <p className="text-[9px] font-medium">
                    Kochi, Kerala, India
                  </p>
                </div>

              </div>

            </div>

            {/* RIGHT CONTACT FORM */}
            <div className="bg-white px-7 py-8 md:px-[30px] md:py-[30px]">

              <form className="w-full">

                {/* NAME AND EMAIL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  <div>
                    <label className="block text-[8px] font-bold text-[#12354B] mb-2">
                      YOUR NAME
                    </label>

                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full h-[28px] rounded-md bg-[#F8FAFB] px-3 text-[9px] text-[#263D4C] placeholder:text-[#B9C1C7] outline-none focus:ring-1 focus:ring-[#29ADD0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[8px] font-bold text-[#12354B] mb-2">
                      EMAIL ADDRESS
                    </label>

                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full h-[28px] rounded-md bg-[#F8FAFB] px-3 text-[9px] text-[#263D4C] placeholder:text-[#B9C1C7] outline-none focus:ring-1 focus:ring-[#29ADD0]"
                    />
                  </div>

                </div>

                {/* SUBJECT */}
                <div className="mt-5">

                  <label className="block text-[8px] font-bold text-[#12354B] mb-2">
                    SUBJECT (OPTIONAL)
                  </label>

                  <input
                    type="text"
                    placeholder="Laundry Inquiry"
                    className="w-full h-[28px] rounded-md bg-[#F8FAFB] px-3 text-[9px] text-[#263D4C] placeholder:text-[#B9C1C7] outline-none focus:ring-1 focus:ring-[#29ADD0]"
                  />

                </div>

                {/* MESSAGE */}
                <div className="mt-4">

                  <label className="block text-[8px] font-bold text-[#12354B] mb-2">
                    YOUR MESSAGE
                  </label>

                  <textarea
                    placeholder="How can we help you?"
                    rows="4"
                    className="w-full h-[66px] resize-none rounded-md bg-[#F8FAFB] px-3 py-3 text-[9px] text-[#263D4C] placeholder:text-[#B9C1C7] outline-none focus:ring-1 focus:ring-[#29ADD0]"
                  />

                </div>

                {/* SEND BUTTON */}
                <button
                  type="button"
                  className="w-full h-[30px] rounded-full mt-3 bg-[#29ADD0] text-white text-[9px] font-semibold flex items-center justify-center gap-2 shadow-[0_5px_12px_rgba(41,173,208,0.25)] hover:bg-[#1599BC] transition"
                >
                  Send Enquiry
                  <Send size={11} />
                </button>

              </form>

            </div>

          </div>

        </div>

        {/* FOOTER */}
        <footer className="max-w-[1060px] w-[90%] mx-auto mt-[28px]">

          {/* FOOTER COLUMNS */}
          <div className="grid grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr_1.5fr] gap-7 md:gap-5 pb-6">

            {/* BRAND */}
            <div className="col-span-2 md:col-span-1">

              <div className="flex items-center gap-1.5">

                <div className="w-[17px] h-[17px] rounded-full border-2 border-[#29ADD0] flex items-center justify-center">
                  <div className="w-[9px] h-[9px] rounded-full bg-[#29ADD0]" />
                </div>

                <h2 className="text-white text-[15px] font-bold tracking-tight">
                  Laundrybin
                </h2>

              </div>

              <p className="text-[#91A9B9] text-[9px] leading-[1.7] mt-3 max-w-[165px]">
                Revolutionizing laundry with
                technology and care. Your local
                partner for all fabric needs.
              </p>

            </div>

            {/* PRODUCT */}
            <div>
              <h3 className="text-white text-[10px] font-semibold mb-3">
                Product
              </h3>

              <ul className="space-y-2 text-[#91A9B9] text-[9px]">
                <li>Features</li>
                <li>Solutions</li>
                <li>Pricing</li>
              </ul>
            </div>

            {/* RESOURCES */}
            <div>
              <h3 className="text-white text-[10px] font-semibold mb-3">
                Resources
              </h3>

              <ul className="space-y-2 text-[#91A9B9] text-[9px]">
                <li>Blog</li>
                <li>FAQ</li>
                <li>Help Center</li>
              </ul>
            </div>

            {/* COMPANY */}
            <div>
              <h3 className="text-white text-[10px] font-semibold mb-3">
                Company
              </h3>

              <ul className="space-y-2 text-[#91A9B9] text-[9px]">
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Lilac Infotech</li>
              </ul>
            </div>

            {/* CONTACT US */}
            <div className="col-span-2 md:col-span-1">

              <h3 className="text-white text-[10px] font-semibold mb-3">
                Contact Us
              </h3>

              <div className="space-y-2 text-[#91A9B9] text-[9px]">

                <p className="flex items-center gap-2">
                  <MapPin size={10} className="text-[#29ADD0] shrink-0" />
                  Lilac Infotech, Govt. Cyberpark
                </p>

                <p className="flex items-center gap-2">
                  <Phone size={10} className="text-[#29ADD0] shrink-0" />
                  +91 83601 309952
                </p>

                <p className="flex items-center gap-2">
                  <Mail size={10} className="text-[#29ADD0] shrink-0" />
                  info@lilacinfotech.com
                </p>

              </div>

            </div>

          </div>

          {/* COPYRIGHT AND SOCIAL ICONS */}
          <div className="border-t border-white/10 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">

            <p className="text-white text-[9px]">
              © 2026 Laundrybin. All rights reserved.
            </p>

            <div className="flex items-center gap-2">

              <a
                href="#"
                aria-label="Facebook"
                className="w-[23px] h-[23px] border border-[#29ADD0] text-white flex items-center justify-center hover:bg-[#29ADD0] transition"
              >
                <Facebook size={11} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-[23px] h-[23px] border border-[#29ADD0] text-white flex items-center justify-center hover:bg-[#29ADD0] transition"
              >
                <Instagram size={11} />
              </a>

              <a
                href="#"
                aria-label="X"
                className="w-[23px] h-[23px] border border-[#29ADD0] text-white flex items-center justify-center text-[11px] hover:bg-[#29ADD0] transition"
              >
                X
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="w-[23px] h-[23px] border border-[#29ADD0] text-white flex items-center justify-center hover:bg-[#29ADD0] transition"
              >
                <Linkedin size={11} />
              </a>

            </div>

          </div>

        </footer>

      </div>

    </section>
  );
}