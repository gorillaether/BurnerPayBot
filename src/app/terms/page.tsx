import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Terms of Service - DID",
  description: "Terms of Service for DID - Decentralized Identity Platform",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="prose prose-invert prose-slate max-w-none">
        <h1 className="text-4xl font-bold mb-8 text-center">Terms of Service</h1>
        
        <p className="text-slate-400 text-center mb-12">
          <strong>Last updated:</strong> June 17, 2025
        </p>

        <div className="space-y-8 text-slate-300">
          <section>
            <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
            <p>
              These Terms of Service constitute a legally binding agreement made between you, whether personally 
              or on behalf of an entity (&ldquo;you&rdquo;) and <strong>Gorillaether, LLC</strong> (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), 
              concerning your access to and use of the DID platform and services (collectively, the &ldquo;Services&rdquo;).
            </p>
            <p className="mt-4">
              By accessing or using the Services, you agree that you have read, understood, and agree to be 
              bound by these Terms of Service. If you do not agree with these Terms, you are expressly prohibited 
              from using the Services and must discontinue use immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mt-12 mb-4">Table of Contents</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li><a href="#user-representations" className="text-pink-500 hover:text-pink-400">User Representations</a></li>
              <li><a href="#user-registration" className="text-pink-500 hover:text-pink-400">User Registration</a></li>
              <li><a href="#prohibited-activities" className="text-pink-500 hover:text-pink-400">Prohibited Activities</a></li>
              <li><a href="#user-content" className="text-pink-500 hover:text-pink-400">User Generated Contributions</a></li>
              <li><a href="#license" className="text-pink-500 hover:text-pink-400">Contribution License</a></li>
              <li><a href="#services-management" className="text-pink-500 hover:text-pink-400">Services Management</a></li>
              <li><a href="#privacy-policy" className="text-pink-500 hover:text-pink-400">Privacy Policy</a></li>
              <li><a href="#copyright" className="text-pink-500 hover:text-pink-400">Copyright Infringements</a></li>
              <li><a href="#term-termination" className="text-pink-500 hover:text-pink-400">Term and Termination</a></li>
              <li><a href="#modifications" className="text-pink-500 hover:text-pink-400">Modifications and Interruptions</a></li>
              <li><a href="#governing-law" className="text-pink-500 hover:text-pink-400">Governing Law</a></li>
              <li><a href="#dispute-resolution" className="text-pink-500 hover:text-pink-400">Dispute Resolution</a></li>
              <li><a href="#corrections" className="text-pink-500 hover:text-pink-400">Corrections</a></li>
              <li><a href="#disclaimer" className="text-pink-500 hover:text-pink-400">Disclaimer</a></li>
              <li><a href="#limitations" className="text-pink-500 hover:text-pink-400">Limitations of Liability</a></li>
              <li><a href="#indemnification" className="text-pink-500 hover:text-pink-400">Indemnification</a></li>
              <li><a href="#user-data" className="text-pink-500 hover:text-pink-400">User Data</a></li>
              <li><a href="#electronic-communications" className="text-pink-500 hover:text-pink-400">Electronic Communications</a></li>
              <li><a href="#miscellaneous" className="text-pink-500 hover:text-pink-400">Miscellaneous</a></li>
              <li><a href="#contact" className="text-pink-500 hover:text-pink-400">Contact Us</a></li>
            </ol>
          </section>

          <section id="user-representations">
            <h2 className="text-2xl font-bold mt-12 mb-4">1. User Representations</h2>
            <p>By using the Services, you represent and warrant that:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>All registration information you submit will be true, accurate, current, and complete</li>
              <li>You will maintain the accuracy of such information and promptly update such registration information as necessary</li>
              <li>You have the legal capacity and you agree to comply with these Terms of Service</li>
              <li>You are not a minor in the jurisdiction in which you reside (you must be at least 18 years of age)</li>
              <li>You will not access the Services through automated or non-human means</li>
              <li>You will not use the Services for any illegal or unauthorized purpose</li>
              <li>Your use of the Services will not violate any applicable law or regulation</li>
            </ul>
          </section>

          <section id="user-registration">
            <h2 className="text-2xl font-bold mt-12 mb-4">2. User Registration</h2>
            <p>
              You may be required to register with the Services. You agree to keep your password confidential 
              and will be responsible for all use of your account and password. We reserve the right to remove, 
              reclaim, or change a username you select if we determine, in our sole discretion, that such 
              username is inappropriate, obscene, or otherwise objectionable.
            </p>
          </section>

          <section id="prohibited-activities">
            <h2 className="text-2xl font-bold mt-12 mb-4">3. Prohibited Activities</h2>
            <p>You may not access or use the Services for any purpose other than that for which we make the Services available. The Services may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.</p>
            <p className="mt-4">As a user of the Services, you agree not to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Systematically retrieve data or other content from the Services to create a collection, compilation, database, or directory</li>
              <li>Circumvent, disable, or otherwise interfere with security-related features of the Services</li>
              <li>Engage in unauthorized framing of or linking to the Services</li>
              <li>Trick, defraud, or mislead us and other users</li>
              <li>Interfere with, disrupt, or create an undue burden on the Services or networks</li>
              <li>Attempt to impersonate another user or person</li>
              <li>Use any information obtained from the Services to harass, abuse, or harm another person</li>
              <li>Use the Services as part of any effort to compete with us</li>
              <li>Decrypt, decompile, disassemble, or reverse engineer any of the software comprising the Services</li>
              <li>Upload or transmit viruses, Trojan horses, or other harmful material</li>
              <li>Harass, annoy, intimidate, or threaten any of our employees or agents</li>
              <li>Copy or adapt the Services&apos; software</li>
              <li>Use the Services in a manner inconsistent with any applicable laws or regulations</li>
            </ul>
          </section>

          <section id="user-content">
            <h2 className="text-2xl font-bold mt-12 mb-4">4. User Generated Contributions</h2>
            <p>
              The Services may invite you to chat, contribute to, or participate in blogs, message boards, 
              online forums, and other functionality, and may provide you with the opportunity to create, 
              submit, post, display, transmit, perform, publish, distribute, or broadcast content and 
              materials to us or on the Services, including but not limited to text, writings, video, 
              audio, photographs, graphics, comments, suggestions, or personal information.
            </p>
            <p className="mt-4">
              Contributions may be viewable by other users of the Services and through third-party websites. 
              When you create or make available any Contributions, you thereby represent and warrant that:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>The creation, distribution, transmission, public display, or performance of your Contributions do not violate the privacy rights, publicity rights, copyrights, contract rights, or any other rights of any person</li>
              <li>You are the creator and owner of or have the necessary licenses, rights, consents, releases, and permissions to use your Contributions</li>
              <li>Your Contributions are not obscene, lewd, lascivious, filthy, violent, harassing, libelous, slanderous, or otherwise objectionable</li>
              <li>Your Contributions do not ridicule, mock, disparage, intimidate, or abuse anyone</li>
              <li>Your Contributions do not contain any material that solicits personal information from anyone under 18</li>
            </ul>
          </section>

          <section id="license">
            <h2 className="text-2xl font-bold mt-12 mb-4">5. Contribution License</h2>
            <p>
              By posting your Contributions to any part of the Services, you automatically grant, and you 
              represent and warrant that you have the right to grant, to us an unrestricted, unlimited, 
              irrevocable, perpetual, non-exclusive, transferable, royalty-free, fully-paid, worldwide 
              right to host, use, copy, reproduce, disclose, sell, resell, publish, broadcast, retitle, 
              archive, store, cache, publicly perform, publicly display, reformat, translate, transmit, 
              excerpt, and distribute such Contributions for any purpose.
            </p>
          </section>

          <section id="services-management">
            <h2 className="text-2xl font-bold mt-12 mb-4">6. Services Management</h2>
            <p>We reserve the right, but not the obligation, to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Monitor the Services for violations of these Terms of Service</li>
              <li>Take appropriate legal action against anyone who violates these Terms</li>
              <li>Refuse, restrict access to, limit availability of, or disable any of your Contributions</li>
              <li>Remove or otherwise modify any content that violates these Terms or is otherwise objectionable</li>
              <li>Maintain, protect, and improve the Services</li>
            </ul>
          </section>

          <section id="privacy-policy">
            <h2 className="text-2xl font-bold mt-12 mb-4">7. Privacy Policy</h2>
            <p>
              We care about data privacy and security. Please review our Privacy Policy: 
              <a href="/privacy" className="text-pink-500 hover:text-pink-400 ml-1">
                https://gorillaether.com/privacy
              </a>. 
              By using the Services, you agree to be bound by our Privacy Policy, which is incorporated 
              into these Terms of Service.
            </p>
          </section>

          <section id="copyright">
            <h2 className="text-2xl font-bold mt-12 mb-4">8. Copyright Infringements</h2>
            <p>
              We respect the intellectual property rights of others. If you believe that any material 
              available on or through the Services infringes upon any copyright you own or control, 
              please immediately notify us using the contact information provided below.
            </p>
          </section>

          <section id="term-termination">
            <h2 className="text-2xl font-bold mt-12 mb-4">9. Term and Termination</h2>
            <p>
              These Terms of Service shall remain in full force and effect while you use the Services. 
              Without limiting any other provision of these Terms, we reserve the right to, in our sole 
              discretion and without notice or liability, deny access to and use of the Services to any 
              person for any reason or for no reason, including without limitation for breach of any 
              representation, warranty, or covenant contained in these Terms or of any applicable law 
              or regulation.
            </p>
          </section>

          <section id="modifications">
            <h2 className="text-2xl font-bold mt-12 mb-4">10. Modifications and Interruptions</h2>
            <p>
              We reserve the right to change, modify, or remove the contents of the Services at any time 
              or for any reason at our sole discretion without notice. However, we have no obligation to 
              update any information on our Services. We will not be liable to you or any third party for 
              any modification, price change, suspension, or discontinuance of the Services.
            </p>
            <p className="mt-4">
              We cannot guarantee the Services will be available at all times. We may experience hardware, 
              software, or other problems or need to perform maintenance related to the Services, resulting 
              in interruptions, delays, or errors.
            </p>
          </section>

          <section id="governing-law">
            <h2 className="text-2xl font-bold mt-12 mb-4">11. Governing Law</h2>
            <p>
              These Terms shall be governed by and defined following the laws of the United States and 
              the State of Arizona. Gorillaether, LLC and yourself irrevocably consent that the courts 
              of Arizona shall have exclusive jurisdiction to resolve any dispute which may arise in 
              connection with these Terms.
            </p>
          </section>

          <section id="dispute-resolution">
            <h2 className="text-2xl font-bold mt-12 mb-4">12. Dispute Resolution</h2>
            <p>
              Any legal action of whatever nature brought by either you or us shall be commenced or 
              prosecuted in the state and federal courts located in Arizona, and the parties hereby 
              consent to, and waive all defenses of lack of personal jurisdiction and forum non conveniens 
              with respect to venue and jurisdiction in such courts.
            </p>
          </section>

          <section id="corrections">
            <h2 className="text-2xl font-bold mt-12 mb-4">13. Corrections</h2>
            <p>
              There may be information on the Services that contains typographical errors, inaccuracies, 
              or omissions. We reserve the right to correct any errors, inaccuracies, or omissions and 
              to change or update the information on the Services at any time, without prior notice.
            </p>
          </section>

          <section id="disclaimer">
            <h2 className="text-2xl font-bold mt-12 mb-4">14. Disclaimer</h2>
            <p>
              THE SERVICES ARE PROVIDED ON AN &ldquo;AS-IS&rdquo; AND &ldquo;AS-AVAILABLE&rdquo; BASIS. YOU AGREE THAT YOUR USE 
              OF THE SERVICES WILL BE AT YOUR SOLE RISK. TO THE FULLEST EXTENT PERMITTED BY LAW, WE 
              DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, IN CONNECTION WITH THE SERVICES AND YOUR USE 
              THEREOF, INCLUDING, WITHOUT LIMITATION, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS 
              FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
            </p>
            <p className="mt-4">
              WE MAKE NO WARRANTIES OR REPRESENTATIONS ABOUT THE ACCURACY OR COMPLETENESS OF THE SERVICES&apos; 
              CONTENT OR THE CONTENT OF ANY WEBSITES LINKED TO THE SERVICES AND WE WILL ASSUME NO LIABILITY 
              OR RESPONSIBILITY FOR ANY (1) ERRORS, MISTAKES, OR INACCURACIES OF CONTENT AND MATERIALS, 
              (2) PERSONAL INJURY OR PROPERTY DAMAGE, OF ANY NATURE WHATSOEVER, RESULTING FROM YOUR ACCESS 
              TO AND USE OF THE SERVICES, (3) ANY UNAUTHORIZED ACCESS TO OR USE OF OUR SECURE SERVERS 
              AND/OR ANY AND ALL PERSONAL INFORMATION AND/OR FINANCIAL INFORMATION STORED THEREIN.
            </p>
          </section>

          <section id="limitations">
            <h2 className="text-2xl font-bold mt-12 mb-4">15. Limitations of Liability</h2>
            <p>
              IN NO EVENT WILL WE OR OUR DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE TO YOU OR ANY THIRD 
              PARTY FOR ANY DIRECT, INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE 
              DAMAGES, INCLUDING LOST PROFIT, LOST REVENUE, LOSS OF DATA, OR OTHER DAMAGES ARISING FROM 
              YOUR USE OF THE SERVICES, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
            </p>
          </section>

          <section id="indemnification">
            <h2 className="text-2xl font-bold mt-12 mb-4">16. Indemnification</h2>
            <p>
              You agree to defend, indemnify, and hold us harmless, including our subsidiaries, affiliates, 
              and all of our respective officers, agents, partners, and employees, from and against any 
              loss, damage, liability, claim, or demand, including reasonable attorneys&apos; fees and expenses, 
              made by any third party due to or arising out of: (1) your Contributions; (2) use of the 
              Services; (3) breach of these Terms of Service; (4) any breach of your representations and 
              warranties set forth in these Terms of Service; (5) your violation of the rights of a third 
              party, including but not limited to intellectual property rights; or (6) any overt harmful 
              act toward any other user of the Services with whom you connected via the Services.
            </p>
          </section>

          <section id="user-data">
            <h2 className="text-2xl font-bold mt-12 mb-4">17. User Data</h2>
            <p>
              We will maintain certain data that you transmit to the Services for the purpose of managing 
              the performance of the Services, as well as data relating to your use of the Services. 
              Although we perform regular routine backups of data, you are solely responsible for all data 
              that you transmit or that relates to any activity you have undertaken using the Services.
            </p>
            <p className="mt-4">
              You agree that we shall have no liability to you for any loss or corruption of any such data, 
              and you hereby waive any right of action against us arising from any such loss or corruption 
              of such data.
            </p>
          </section>

          <section id="electronic-communications">
            <h2 className="text-2xl font-bold mt-12 mb-4">18. Electronic Communications, Transactions, and Signatures</h2>
            <p>
              Visiting the Services, sending us emails, and completing online forms constitute electronic 
              communications. You consent to receive electronic communications, and you agree that all 
              agreements, notices, disclosures, and other communications we provide to you electronically, 
              via email and on the Services, satisfy any legal requirement that such communication be in 
              writing.
            </p>
            <p className="mt-4">
              YOU HEREBY AGREE TO THE USE OF ELECTRONIC SIGNATURES, CONTRACTS, ORDERS, AND OTHER RECORDS, 
              AND TO ELECTRONIC DELIVERY OF NOTICES, POLICIES, AND RECORDS OF TRANSACTIONS INITIATED OR 
              COMPLETED BY US OR VIA THE SERVICES.
            </p>
          </section>

          <section id="miscellaneous">
            <h2 className="text-2xl font-bold mt-12 mb-4">19. Miscellaneous</h2>
            <p>
              These Terms of Service and any policies or operating rules posted by us on the Services or 
              in respect to the Services constitute the entire agreement and understanding between you and 
              us. Our failure to exercise or enforce any right or provision of these Terms of Service shall 
              not operate as a waiver of such right or provision.
            </p>
            <p className="mt-4">
              These Terms of Service operate to the fullest extent permissible by law. We may assign any 
              or all of our rights and obligations to others at any time. We shall not be responsible or 
              liable for any loss, damage, delay, or failure to act caused by any cause beyond our 
              reasonable control.
            </p>
            <p className="mt-4">
              If any provision or part of a provision of these Terms of Service is determined to be 
              unlawful, void, or unenforceable, that provision or part of the provision is deemed severable 
              from these Terms of Service and does not affect the validity and enforceability of any 
              remaining provisions.
            </p>
          </section>

          <section id="contact">
            <h2 className="text-2xl font-bold mt-12 mb-4">20. Contact Us</h2>
            <p>
              In order to resolve a complaint regarding the Services or to receive further information 
              regarding use of the Services, please contact us at:
            </p>
            <address className="not-italic mt-4 pl-4 border-l-2 border-pink-500">
              <strong>Gorillaether, LLC</strong><br />
              P.O. Box 82013<br />
              Phoenix, AZ 85071<br />
              United States<br />
              Email: <a href="mailto:info@gorillaether.com" className="text-pink-500 hover:text-pink-400">info@gorillaether.com</a>
            </address>
          </section>

          <div className="mt-16 p-6 bg-slate-800/50 rounded-lg border border-slate-700">
            <p className="text-sm text-slate-400">
              <strong>Note:</strong> These Terms of Service were last updated on June 17, 2025. 
              We reserve the right to modify these terms at any time. Please review this page 
              periodically for changes. Your continued use of the Services following the posting 
              of changes constitutes your acceptance of such changes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}