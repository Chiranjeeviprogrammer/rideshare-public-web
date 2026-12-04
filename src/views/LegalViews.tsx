import React from 'react';
import { AlertTriangle } from 'lucide-react';

const LegalDisclaimer: React.FC = () => (
  <div className="legal-alert">
    <AlertTriangle size={24} style={{ flexShrink: 0 }} />
    <div>
      <strong>Notice: Pre-Production Legal Draft</strong>
      <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--warning)' }}>
        This document represents an initial operational draft intended to describe current platform mechanics. It requires formal review and customization by qualified legal counsel in your operating jurisdiction before live commercial enforcement.
      </p>
    </div>
  </div>
);

export const PrivacyPolicyView: React.FC = () => (
  <div className="section">
    <div className="container legal-container">
      <div className="section-title-wrap">
        <div className="section-tag">User Privacy & Data Protection</div>
        <h1 className="section-heading">Privacy Policy</h1>
        <p className="section-desc">Last updated: October 2026 • Effective upon formal publication</p>
      </div>

      <LegalDisclaimer />

      <div className="card-glass" style={{ padding: '40px' }}>
        <div className="legal-section">
          <h3>1. Information We Collect</h3>
          <p>
            RideShare collects information necessary to deliver safe, authentic carpooling services between verified participants. This includes:
          </p>
          <ul style={{ paddingLeft: '24px', marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-muted)' }}>
            <li><strong>Account Identity:</strong> Full legal name, verified email address, mobile phone number, and encrypted password credentials.</li>
            <li><strong>Driver Verification Documents:</strong> High-resolution photographs of your permanent Driving Licence, Vehicle Registration Certificate (RC), and vehicle identification numbers for regulatory verification.</li>
            <li><strong>Trip & Geolocation Data:</strong> Precise GPS coordinates during active rides to power real-time ETA calculations, route guidance, and safety logging.</li>
            <li><strong>Payment & Ledger Records:</strong> Transaction references, timestamps, booking identifiers, payment method (Cash or Digital), and platform commission records. (Credit card numbers and bank credentials are processed via Razorpay and never stored on RideShare servers).</li>
          </ul>
        </div>

        <div className="legal-section">
          <h3>2. How Your Information is Used</h3>
          <p>
            Your information is used strictly to authenticate user identity, prevent fraudulent duplicate profiles, ensure driver document validity, match co-travelers traveling compatible routes, and calculate platform commissions.
          </p>
        </div>

        <div className="legal-section">
          <h3>3. Data Retention & Document Storage Security</h3>
          <p>
            Driver documents submitted through the mobile application are stored with restricted private access permissions. Driving licences and government credentials are never accessible publicly on the web or exposed to other riders. Financial transaction logs are preserved to satisfy statutory accounting regulations.
          </p>
        </div>

        <div className="legal-section">
          <h3>4. User Rights</h3>
          <p>
            Users may request a full export of their personal account data or submit an account deactivation request by contacting support@rideshare.com. Suspension and safety audit records are maintained in compliance with transit safety regulations.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const TermsView: React.FC = () => (
  <div className="section">
    <div className="container legal-container">
      <div className="section-title-wrap">
        <div className="section-tag">Terms of Platform Use</div>
        <h1 className="section-heading">Terms and Conditions of Service</h1>
        <p className="section-desc">Last updated: October 2026 • Effective upon formal publication</p>
      </div>

      <LegalDisclaimer />

      <div className="card-glass" style={{ padding: '40px' }}>
        <div className="legal-section">
          <h3>1. Nature of the Service</h3>
          <p>
            RideShare is a technology matching platform designed to connect individual vehicle owners (Drivers) traveling scheduled trips with passengers (Riders) heading along compatible routes to share fuel and maintenance costs. RideShare does not own vehicles, provide taxi transportation services, or employ drivers.
          </p>
        </div>

        <div className="legal-section">
          <h3>2. User Eligibility & Account Integrity</h3>
          <p>
            All registered users must be at least 18 years of age. Accounts are strictly personal and non-transferable. Attempting to create duplicate accounts, misrepresent identity, or circumvent administrative suspension will result in immediate permanent banning.
          </p>
        </div>

        <div className="legal-section">
          <h3>3. Boarding OTP & Trip Completion Protocol</h3>
          <p>
            The Rider agrees to share the 4-digit boarding OTP with the Driver only after safely arriving at the designated vehicle. The Driver agrees never to commence a trip or confirm pickup without the passenger's validated OTP.
          </p>
        </div>

        <div className="legal-section">
          <h3>4. Code of Conduct & Zero Tolerance Safety</h3>
          <p>
            Harassment, discrimination, reckless driving, substance consumption, or carrying hazardous cargo is strictly prohibited. Violations reported to our administrative team trigger immediate investigation and potential account suspension with law enforcement escalation where warranted.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const CancellationPolicyView: React.FC = () => (
  <div className="section">
    <div className="container legal-container">
      <div className="section-title-wrap">
        <div className="section-tag">Refund & Cancellation Rules</div>
        <h1 className="section-heading">Cancellation and Refund Policy</h1>
        <p className="section-desc">Last updated: October 2026 • Effective upon formal publication</p>
      </div>

      <LegalDisclaimer />

      <div className="card-glass" style={{ padding: '40px' }}>
        <div className="legal-section">
          <h3>1. Passenger Cancellation Guidelines</h3>
          <p>
            Passengers who cancel their booking more than <strong>2 hours prior to scheduled departure</strong> receive a 100% refund for prepaid digital orders, with zero penalty.
          </p>
          <p style={{ marginTop: '12px' }}>
            Cancellations made less than 2 hours prior to departure, or passenger no-shows at the designated pickup point, may result in a non-refundable cancellation fee to compensate the vehicle owner for holding seat capacity.
          </p>
        </div>

        <div className="legal-section">
          <h3>2. Driver Trip Cancellation</h3>
          <p>
            If a Driver cancels a scheduled ride, 100% of prepaid passenger amounts are immediately refunded to the original payment source. Frequent or unexcused driver cancellations will reduce the driver's platform trust score and may result in administrative review.
          </p>
        </div>

        <div className="legal-section">
          <h3>3. Refund Processing Timelines</h3>
          <p>
            Authorized refunds processed through the payment gateway typically reflect in the user's UPI or bank card account within 3 to 5 business days, subject to the issuing bank's settlement cycle.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const DriverTermsView: React.FC = () => (
  <div className="section">
    <div className="container legal-container">
      <div className="section-title-wrap">
        <div className="section-tag">Driver Partner Agreement</div>
        <h1 className="section-heading">Driver Terms & Operational Standards</h1>
        <p className="section-desc">Last updated: October 2026 • Effective upon formal publication</p>
      </div>

      <LegalDisclaimer />

      <div className="card-glass" style={{ padding: '40px' }}>
        <div className="legal-section">
          <h3>1. Driver Verification & Approval</h3>
          <p>
            No user may publish rides or act as a Driver until their driving licence, vehicle registration (RC), and motor insurance have been reviewed and approved by RideShare administrators. RideShare reserves the right to reject or request updated documentation at any time.
          </p>
        </div>

        <div className="legal-section">
          <h3>2. Platform Commission & Financial Accounting</h3>
          <p>
            Drivers agree that RideShare retains a <strong>15% platform commission</strong> on passenger fares. For online bookings, the driver's 85% share is disbursed according to platform payout schedules. For cash rides, the driver collects 100% in person, and the 15% platform commission is debited against the driver's platform ledger.
          </p>
        </div>

        <div className="legal-section">
          <h3>3. Commission Settlement Threshold</h3>
          <p>
            If a Driver's accumulated unpaid cash commission reaches or exceeds <strong>₹500.00</strong>, the platform automatically halts the creation of new trips until the outstanding ledger balance is settled through the mobile application.
          </p>
        </div>

        <div className="legal-section">
          <h3>4. Vehicle Maintenance & Safety Compliance</h3>
          <p>
            The Driver covenants that their motor vehicle is maintained in roadworthy condition, complies with all regional motor vehicle laws, possesses valid pollution under control (PUC) certification, and has functioning seatbelts for all passengers.
          </p>
        </div>
      </div>
    </div>
  </div>
);
