const LAST_UPDATED = "December 12, 2026";

const LEGAL_PAGES = {
  "/about": { title: "About ViewSVG", documentTitle: "About" },
  "/privacy": { title: "Privacy Policy", documentTitle: "Privacy Policy" },
  "/terms": {
    title: "Terms & Conditions",
    documentTitle: "Terms & Conditions",
  },
};

function AboutContent() {
  return (
    <>
      <p>
        ViewSVG is a free, browser-based tool for viewing SVG files. Paste SVG
        markup or open an SVG file to preview it, then use fit-to-view, zoom,
        and whole-view controls to inspect it.
      </p>
      <section>
        <h3>How ViewSVG works</h3>
        <p>
          SVG text and selected files are read and rendered in your browser.
          ViewSVG does not upload your SVG content to its own server or require
          an account.
        </p>
      </section>
      <section>
        <h3>Operator</h3>
        <p>
          ViewSVG is independently operated by Pratham Jaiswal in India. For
          questions or feedback, email{" "}
          <a href="mailto:contact@prathamjaiswal.com">
            contact@prathamjaiswal.com
          </a>
          .
        </p>
        <p>
          View the source code on{" "}
          <a
            href="https://github.com/pratham-jaiswal/viewsvg"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          .
        </p>
      </section>
    </>
  );
}

function PrivacyContent() {
  return (
    <>
      <p>
        This notice explains what information may be processed when you visit
        ViewSVG and how the site works. ViewSVG is operated by Pratham Jaiswal,
        an individual based in India. Contact:
        <a href="mailto:contact@prathamjaiswal.com">
          {" "}
          contact@prathamjaiswal.com
        </a>
        .
      </p>
      <section>
        <h3>SVG content</h3>
        <p>
          SVG text you paste and SVG files you select are processed in your
          browser to create the preview. ViewSVG does not send this content to
          its own server or store it in an account. The preview uses a temporary
          browser object URL. Use Clear to remove the current content from the
          page; closing the tab ends the page session.
        </p>
      </section>
      <section>
        <h3>Hosting and technical information</h3>
        <p>
          ViewSVG is hosted on Vercel. When your browser requests the site,
          Vercel may process technical information such as your IP address,
          browser and device details, request data, and security or diagnostic
          logs to deliver and protect its hosting services. ViewSVG does not add
          its own analytics or advertising tracker. Vercel describes its
          practices in its
          <a
            href="https://vercel.com/legal/privacy-notice"
            target="_blank"
            rel="noopener noreferrer"
          >
            {" "}
            Privacy Notice
          </a>
          .
        </p>
      </section>
      <section>
        <h3>Third-party services</h3>
        <p>
          The floating Patreon button appears throughout ViewSVG and loads its
          image from Cloudinary. Loading any page may therefore send technical
          request information, such as your IP address and browser details, to
          Cloudinary. See{" "}
          <a
            href="https://cloudinary.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cloudinary’s Privacy Policy
          </a>
          .
        </p>
        <p>
          If you follow the Patreon link, you leave ViewSVG and interact with
          Patreon. Patreon then processes information under its own{" "}
          <a
            href="https://privacy.patreon.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Privacy Policy
          </a>
          .
        </p>
      </section>
      <section>
        <h3>Cookies, retention, and choices</h3>
        <p>
          ViewSVG does not set analytics or advertising cookies. ViewSVG does
          not retain SVG content on a server. Technical logs held by Vercel or
          request information held by third-party services are subject to those
          providers’ retention practices and policies.
        </p>
        <p>
          To ask a privacy question or make a request about information handled
          by ViewSVG, contact
          <a href="mailto:contact@prathamjaiswal.com">
            {" "}
            contact@prathamjaiswal.com
          </a>
          . Requests about information handled directly by Vercel, Cloudinary,
          or Patreon should be directed to that provider. Your rights depend on
          applicable law.
        </p>
      </section>
    </>
  );
}

function TermsContent() {
  return (
    <>
      <p>
        These terms cover your use of ViewSVG, a free browser-based tool
        operated by Pratham Jaiswal in India. By using the site, you agree to
        these terms. If you do not agree, do not use ViewSVG.
      </p>
      <section>
        <h3>The service</h3>
        <p>
          ViewSVG lets you paste or select SVG content and view it in your
          browser. It is provided without an account or charge. ViewSVG is not a
          file-hosting service; your SVG content is processed locally in your
          browser and is not uploaded to ViewSVG’s server.
        </p>
      </section>
      <section>
        <h3>Your files and use</h3>
        <p>
          You are responsible for the files and markup you choose to open. Only
          use content you own or are authorized to use. Do not use ViewSVG for
          unlawful purposes, to infringe another person’s rights, or to
          interfere with the site or other users.
        </p>
      </section>
      <section>
        <h3>Availability and warranty</h3>
        <p>
          ViewSVG is provided on an “as is” and “as available” basis. No
          guarantee is made that the service will always be available,
          error-free, or render every SVG identically across browsers and
          devices. Check important files and results independently before
          relying on them.
        </p>
      </section>
      <section>
        <h3>Liability</h3>
        <p>
          To the maximum extent permitted by applicable law, the operator is not
          liable for indirect or consequential loss arising from use of or
          inability to use ViewSVG. Nothing in these terms excludes liability or
          consumer rights that cannot be excluded under applicable law.
        </p>
      </section>
      <section>
        <h3>Third-party services and changes</h3>
        <p>
          The site may link to third-party services, including Patreon. Those
          services are governed by their own terms and policies. ViewSVG may
          change or discontinue features and may update these terms; the date
          above identifies the current version.
        </p>
      </section>
      <section>
        <h3>Applicable law and contact</h3>
        <p>
          These terms are governed by the laws of India, subject to mandatory
          rights and protections that apply to you. Questions about these terms
          can be sent to
          <a href="mailto:contact@prathamjaiswal.com">
            {" "}
            contact@prathamjaiswal.com
          </a>
          .
        </p>
      </section>
    </>
  );
}

const PAGE_CONTENT = {
  "/about": AboutContent,
  "/privacy": PrivacyContent,
  "/terms": TermsContent,
};

export function LegalPage({ path }) {
  const page = LEGAL_PAGES[path];
  const Content = PAGE_CONTENT[path];

  return (
    <main className="legal-layout" id="main-content">
      <article className="legal-content" aria-labelledby="legal-title">
        <a className="legal-back-link" href="/">
          Back to ViewSVG
        </a>
        <h2 id="legal-title">{page.title}</h2>
        <p className="legal-updated">Last updated {LAST_UPDATED}</p>
        <Content />
      </article>
    </main>
  );
}
