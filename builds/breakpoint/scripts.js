// Breakpoint content. Every caller line is made up. Every rule is quoted from the official
// source named next to it, read on the official page on 7 Dec 2026.
// breakAt is the 0-based index of the step that breaks. short is the index label.
window.BREAKPOINT_SCRIPTS = [
  {
    id: 'pin-to-receive',
    short: 'PIN to receive',
    title: 'Enter your PIN to receive money',
    steps: [
      'Hello sir, I want to buy the sofa you listed. I can pay right now.',
      'I have sent you a request on UPI. Please open your app.',
      'Now enter your UPI PIN, and the Rs 12,000 comes to you.'
    ],
    breakAt: 2,
    rule: 'There is no need to enter PIN / password anywhere to receive money.',
    plain: 'A PIN only ever sends money out of your account.',
    source: 'RBI, BE(A)WARE booklet, section 3',
    date: '7 Mar 2022',
    url: 'https://www.rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf'
  },
  {
    id: 'qr-to-receive',
    short: 'QR to receive',
    title: 'Scan this QR to receive money',
    steps: [
      'Madam, the payment for your order is ready.',
      'I am sending a QR code on WhatsApp.',
      'Scan it and enter your PIN to get the money.'
    ],
    breakAt: 2,
    rule: 'Never scan any QR code to receive money. Transactions involving receipt of money do not require scanning barcodes / QR codes or entering mobile banking PIN (m-PIN), passwords, etc.',
    plain: 'Scanning a QR code is how you pay, not how you get paid.',
    source: 'RBI, BE(A)WARE booklet, section 9',
    date: '7 Mar 2022',
    url: 'https://www.rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf'
  },
  {
    id: 'fake-care',
    short: 'Care number',
    title: 'Fake customer care on a mobile number',
    steps: [
      'Bank customer care here. Your refund is stuck.',
      'I can fix it today. I will stay with you.',
      'Call me back on my mobile. It is our care line.',
      'Now install this app so I can see your screen.'
    ],
    breakAt: 2,
    rule: 'Always obtain the customer care contact details from the official websites. Customer care numbers are never in the form of mobile numbers.',
    plain: 'If care called from, or was found as, a mobile number, it is not your bank.',
    source: 'RBI, BE(A)WARE booklet, section 8',
    date: '7 Mar 2022',
    url: 'https://www.rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf'
  },
  {
    id: 'kyc',
    short: 'KYC expired',
    title: 'Your KYC has expired',
    steps: [
      'I am calling from your bank. Your KYC has expired.',
      'Your account will be blocked today.',
      'Tell me the OTP we just sent, and I will update it now.'
    ],
    breakAt: 2,
    rule: 'Bank officials / financial institutions / RBI / any genuine entity never ask customers to share confidential information such as username / password / card details / CVV / OTP.',
    plain: 'Nobody real asks for your OTP. Not your bank, not RBI.',
    source: 'RBI, BE(A)WARE booklet, section 2',
    date: '7 Mar 2022',
    url: 'https://www.rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf'
  },
  {
    id: 'digital-arrest',
    short: 'Digital arrest',
    title: 'Digital arrest',
    steps: [
      'This is the police. A parcel in your name had drugs in it.',
      'You are under digital arrest. Stay on this video call. Tell no one.',
      'Transfer the money to a safe account to clear your name.'
    ],
    breakAt: 1,
    rule: 'There is no concept of Digital Arrest under any Indian Laws.',
    plain: 'Real police do not arrest anyone on a video call. Hang up and call your nearest police station.',
    source: 'I4C advisory TAU/ADV/003',
    date: '6 Mar 2025',
    url: 'https://i4c.mha.gov.in/theme/resources/advisories/ADVISORYTAU-ADV-003DigitalArrest06.03.2025.pdf'
  },
  {
    id: 'job',
    short: 'Job fee',
    title: 'Part-time job, pay a small fee',
    steps: [
      'Hi, we have a work-from-home job. Like videos, earn Rs 500 a day.',
      'You did well. Here is your first Rs 150.',
      'To unlock bigger tasks, pay a Rs 2,000 joining fee first.'
    ],
    breakAt: 2,
    rule: 'Always remember that a genuine company offering a job will never ask for money for offering the job.',
    plain: 'A real job pays you. It never asks you to pay first.',
    source: 'RBI, BE(A)WARE booklet, section 13',
    date: '7 Mar 2022',
    url: 'https://www.rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf'
  }
];
