import Image from "next/image";
import Link from "next/link";

import AnimatedText from "@/components/common/AnimatedText";
import Footer from "@/components/footer/Footer";
import { phoneContact } from "@/data/contact";

export const metadata = {
  title: "StonePlus — Em desenvolvimento",
  description: "O novo site da StonePlus está em desenvolvimento.",
};

export default function UnderDevelopmentPage() {
  return (
    <div className="theme-elegant">
      <div className="dark-mode">
        <div className="page bg-dark-1" id="top">
          <nav className="main-nav dark dark-mode transparent stick-fixed wow-menubar">
            <div className="main-nav-sub full-wrapper">
              <div className="nav-logo-wrap local-scroll">
                <Link href="/" className="logo font-alt" aria-label="StonePlus">
                  <Image
                    src="/assets/images/demo-elegant/logo-white.png"
                    alt="StonePlus"
                    width={170}
                    height={12}
                    priority
                  />
                </Link>
              </div>
            </div>
          </nav>

          <main id="main">
            <section
              className="home-section bg-dark-1 bg-dark-alpha-60 light-content parallax-5"
              style={{
                backgroundImage:
                  "url(/assets/images/demo-elegant/section-bg.jpg)",
              }}
              aria-labelledby="development-title"
            >
              <div className="container min-height-100vh d-flex align-items-center justify-content-center pt-100 pb-100 pt-sm-120 pb-sm-120">
                <div className="home-content text-center">
                  <div className="row">
                    <div className="col-sm-10 offset-sm-1 col-md-8 offset-md-2 col-lg-8 offset-lg-2">
                      <div>
                        <h2
                          className="section-title-tiny mb-50 mb-sm-30 wow fadeInDownShort"
                          data-wow-delay=".1s"
                        >
                          StonePlus
                        </h2>
                        <h1
                          id="development-title"
                          className="hs-title-3 mb-30 wow charsAnimInLong"
                          aria-label="Site em construção"
                        >
                          <span
                            className="wow charsAnimInLong"
                            data-splitting="chars"
                          >
                            <AnimatedText text="Site em construção" />
                          </span>
                        </h1>
                        <p
                          className="mb-50 mb-sm-30 wow fadeInUp"
                          data-wow-delay=".2s"
                        >
                          Enquanto isso, fale com nossa equipe pelo WhatsApp:{" "}
                          {phoneContact.display}
                        </p>
                        <div
                          className="wow fadeInUpShort"
                          data-wow-delay=".57s"
                        >
                          <a
                            href={phoneContact.whatsappUrl}
                            className="link-hover-anim link-circle-1 align-middle"
                            target="_blank"
                            rel="noopener noreferrer"
                            data-link-animate="y"
                          >
                            <span className="link-strong link-strong-unhovered">
                              Falar pelo WhatsApp{" "}
                              <i
                                className="mi-arrow-right size-18 align-middle"
                                aria-hidden="true"
                              />
                            </span>
                            <span
                              className="link-strong link-strong-hovered"
                              aria-hidden="true"
                            >
                              Falar pelo WhatsApp{" "}
                              <i className="mi-arrow-right size-18 align-middle" />
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
          <footer className="bg-dark-2 light-content footer z-index-1 position-relative">
            <Footer />
          </footer>
        </div>
      </div>
    </div>
  );
}
