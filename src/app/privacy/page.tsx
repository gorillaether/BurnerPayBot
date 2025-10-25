import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Privacy Policy - DID",
  description: "Privacy Policy for DID - Decentralized Identity Platform",
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="prose prose-invert prose-slate max-w-none">
        <h1 className="text-4xl font-bold mb-8 text-center">Privacy Policy</h1>
        
        <p className="text-slate-400 text-center mb-12">
          <strong>Last updated:</strong> June 17, 2025
        </p>

        <div className="space-y-8 text-slate-300">
          <section>
            <p>
              This Privacy Notice for <strong>Gorillaether, LLC</strong> (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), 
              describes how and why we might access, collect, store, use, and/or share (&ldquo;process&rdquo;) 
              your personal information when you use our services (&ldquo;Services&rdquo;), including when you:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Visit our website at <a href="https://gorillaether.com" className="text-pink-500 hover:text-pink-400">https://gorillaether.com</a> or any website of ours that links to this Privacy Notice</li>
              <li>Engage with us in other related ways, including any sales, marketing, or events</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mt-12 mb-4">Summary of Key Points</h2>
            <div className="bg-slate-800/50 p-6 rounded-lg space-y-4">
              <p><strong>What personal information do we process?</strong> When you visit, use, or navigate our Services, we may process personal information depending on how you interact with us and the Services, the choices you make, and the products and features you use.</p>
              
              <p><strong>Do we process any sensitive personal information?</strong> We do not process sensitive personal information.</p>
              
              <p><strong>Do we collect any information from third parties?</strong> We do not collect any information from third parties.</p>
              
              <p><strong>How do we process your information?</strong> We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law.</p>
              
              <p><strong>How do we keep your information safe?</strong> We have adequate organizational and technical processes and procedures in place to protect your personal information.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mt-12 mb-4">Table of Contents</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li><a href="#info-collect" className="text-pink-500 hover:text-pink-400">What Information Do We Collect?</a></li>
              <li><a href="#info-use" className="text-pink-500 hover:text-pink-400">How Do We Process Your Information?</a></li>
              <li><a href="#info-share" className="text-pink-500 hover:text-pink-400">When and With Whom Do We Share Your Personal Information?</a></li>
              <li><a href="#cookies" className="text-pink-500 hover:text-pink-400">Do We Use Cookies and Other Tracking Technologies?</a></li>
              <li><a href="#social-logins" className="text-pink-500 hover:text-pink-400">How Do We Handle Your Social Logins?</a></li>
              <li><a href="#info-retain" className="text-pink-500 hover:text-pink-400">How Long Do We Keep Your Information?</a></li>
              <li><a href="#info-safe" className="text-pink-500 hover:text-pink-400">How Do We Keep Your Information Safe?</a></li>
              <li><a href="#info-minors" className="text-pink-500 hover:text-pink-400">Do We Collect Information From Minors?</a></li>
              <li><a href="#privacy-rights" className="text-pink-500 hover:text-pink-400">What Are Your Privacy Rights?</a></li>
              <li><a href="#dnt" className="text-pink-500 hover:text-pink-400">Controls for Do-Not-Track Features</a></li>
              <li><a href="#us-laws" className="text-pink-500 hover:text-pink-400">Do United States Residents Have Specific Privacy Rights?</a></li>
              <li><a href="#policy-updates" className="text-pink-500 hover:text-pink-400">Do We Make Updates to This Notice?</a></li>
              <li><a href="#contact" className="text-pink-500 hover:text-pink-400">How Can You Contact Us About This Notice?</a></li>
            </ol>
          </section>

          <section id="info-collect">
            <h2 className="text-2xl font-bold mt-12 mb-4">1. What Information Do We Collect?</h2>
            <h3 className="text-xl font-semibold mt-6 mb-3">Personal Information You Disclose to Us</h3>
            <p className="italic mb-4"><strong>In Short:</strong> We collect personal information that you provide to us.</p>
            <p>We collect personal information that you voluntarily provide to us when you register on the Services, express an interest in obtaining information about us or our products and Services, when you participate in activities on the Services, or otherwise when you contact us.</p>
            
            <p className="mt-4"><strong>Personal Information Provided by You.</strong> The personal information we collect may include the following:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Names</li>
              <li>Phone numbers</li>
              <li>Email addresses</li>
              <li>Usernames</li>
            </ul>

            <p className="mt-4"><strong>Payment Data.</strong> We may collect data necessary to process your payment if you choose to make purchases, such as your payment instrument number and the security code associated with your payment instrument. All payment data is handled and stored by Stripe. You may find their privacy notice at <a href="https://stripe.com/privacy" className="text-pink-500 hover:text-pink-400">https://stripe.com/privacy</a>.</p>

            <p className="mt-4"><strong>Social Media Login Data.</strong> We may provide you with the option to register with us using your existing social media account details. If you choose to register in this way, we will collect certain profile information about you from the social media provider.</p>
          </section>

          <section id="info-use">
            <h2 className="text-2xl font-bold mt-12 mb-4">2. How Do We Process Your Information?</h2>
            <p className="italic mb-4"><strong>In Short:</strong> We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law.</p>
            <p><strong>We process your personal information for a variety of reasons, including:</strong></p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li><strong>To facilitate account creation and authentication</strong> and otherwise manage user accounts.</li>
              <li><strong>To comply with our legal obligations.</strong> We may process your information to comply with our legal obligations, respond to legal requests, and exercise, establish, or defend our legal rights.</li>
            </ul>
          </section>

          <section id="info-share">
            <h2 className="text-2xl font-bold mt-12 mb-4">3. When and With Whom Do We Share Your Personal Information?</h2>
            <p className="italic mb-4"><strong>In Short:</strong> We may share information in specific situations described in this section and/or with third parties.</p>
            <p>We may need to share your personal information in the following situations:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li><strong>Business Transfers.</strong> We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.</li>
            </ul>
          </section>

          <section id="cookies">
            <h2 className="text-2xl font-bold mt-12 mb-4">4. Do We Use Cookies and Other Tracking Technologies?</h2>
            <p className="italic mb-4"><strong>In Short:</strong> We may use cookies and other tracking technologies to collect and store your information.</p>
            <p>We may use cookies and similar tracking technologies to gather information when you interact with our Services. Some online tracking technologies help us maintain the security of our Services and your account, prevent crashes, fix bugs, save your preferences, and assist with basic site functions.</p>
            
            <h3 className="text-xl font-semibold mt-6 mb-3">Google Analytics</h3>
            <p>We may share your information with Google Analytics to track and analyze the use of the Services. To opt out of being tracked by Google Analytics across the Services, visit <a href="https://tools.google.com/dlpage/gaoptout" className="text-pink-500 hover:text-pink-400">https://tools.google.com/dlpage/gaoptout</a>.</p>
          </section>

          <section id="social-logins">
            <h2 className="text-2xl font-bold mt-12 mb-4">5. How Do We Handle Your Social Logins?</h2>
            <p className="italic mb-4"><strong>In Short:</strong> If you choose to register or log in to our Services using a social media account, we may have access to certain information about you.</p>
            <p>Our Services offer you the ability to register and log in using your third-party social media account details. Where you choose to do this, we will receive certain profile information about you from your social media provider.</p>
          </section>

          <section id="info-retain">
            <h2 className="text-2xl font-bold mt-12 mb-4">6. How Long Do We Keep Your Information?</h2>
            <p className="italic mb-4"><strong>In Short:</strong> We keep your information for as long as necessary to fulfill the purposes outlined in this Privacy Notice unless otherwise required by law.</p>
            <p>We will only keep your personal information for as long as it is necessary for the purposes set out in this Privacy Notice, unless a longer retention period is required or permitted by law. No purpose in this notice will require us keeping your personal information for longer than the period of time in which users have an account with us.</p>
          </section>

          <section id="info-safe">
            <h2 className="text-2xl font-bold mt-12 mb-4">7. How Do We Keep Your Information Safe?</h2>
            <p className="italic mb-4"><strong>In Short:</strong> We aim to protect your personal information through a system of organizational and technical security measures.</p>
            <p>We have implemented appropriate and reasonable technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.</p>
          </section>

          <section id="info-minors">
            <h2 className="text-2xl font-bold mt-12 mb-4">8. Do We Collect Information From Minors?</h2>
            <p className="italic mb-4"><strong>In Short:</strong> We do not knowingly collect data from or market to children under 18 years of age.</p>
            <p>We do not knowingly collect, solicit data from, or market to children under 18 years of age, nor do we knowingly sell such personal information. By using the Services, you represent that you are at least 18 or that you are the parent or guardian of such a minor and consent to such minor dependent&apos;s use of the Services.</p>
          </section>

          <section id="privacy-rights">
            <h2 className="text-2xl font-bold mt-12 mb-4">9. What Are Your Privacy Rights?</h2>
            <p className="italic mb-4"><strong>In Short:</strong> You may review, change, or terminate your account at any time.</p>
            
            <h3 className="text-xl font-semibold mt-6 mb-3">Withdrawing Your Consent</h3>
            <p>If we are relying on your consent to process your personal information, you have the right to withdraw your consent at any time. You can withdraw your consent by contacting us using the contact details provided below.</p>
            
            <h3 className="text-xl font-semibold mt-6 mb-3">Account Information</h3>
            <p>If you would at any time like to review or change the information in your account or terminate your account, you can contact us using the contact information provided.</p>
          </section>

          <section id="dnt">
            <h2 className="text-2xl font-bold mt-12 mb-4">10. Controls for Do-Not-Track Features</h2>
            <p>Most web browsers and some mobile operating systems and mobile applications include a Do-Not-Track (&ldquo;DNT&rdquo;) feature or setting you can activate to signal your privacy preference not to have data about your online browsing activities monitored and collected. We do not currently respond to DNT browser signals.</p>
          </section>

          <section id="us-laws">
            <h2 className="text-2xl font-bold mt-12 mb-4">11. Do United States Residents Have Specific Privacy Rights?</h2>
            <p className="italic mb-4"><strong>In Short:</strong> If you are a resident of certain US states, you may have the right to request access to and receive details about the personal information we maintain about you.</p>
            <p>Depending upon the state where you live, you may have various rights regarding your personal information, including the right to know what information we collect, access your information, correct inaccuracies, delete your information, and opt out of certain data processing activities.</p>
          </section>

          <section id="policy-updates">
            <h2 className="text-2xl font-bold mt-12 mb-4">12. Do We Make Updates to This Notice?</h2>
            <p className="italic mb-4"><strong>In Short:</strong> Yes, we will update this notice as necessary to stay compliant with relevant laws.</p>
            <p>We may update this Privacy Notice from time to time. The updated version will be indicated by an updated &ldquo;Revised&rdquo; date at the top of this Privacy Notice.</p>
          </section>

          <section id="contact">
            <h2 className="text-2xl font-bold mt-12 mb-4">13. How Can You Contact Us About This Notice?</h2>
            <p>If you have questions or comments about this notice, you may email us at <a href="mailto:info@gorillaether.com" className="text-pink-500 hover:text-pink-400">info@gorillaether.com</a> or contact us by post at:</p>
            <address className="not-italic mt-4 pl-4 border-l-2 border-pink-500">
              Gorillaether, LLC<br />
              P.O. Box 82013<br />
              Phoenix, AZ 85071<br />
              United States
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}