# Dawaya Complete Website — Premium Green & White

## Included features
- Responsive premium green/white UI and medical-cross branding
- First-visit setup asks language, age, gender (optional), preferred pharmacy, optional health notes, and an optional first medicine/time
- Arabic/English interface
- Medicine list with medicine name, prescribed instructions, time, notes and optional daily reminder
- Browser notification reminders while the site is open and notification permission has been granted
- Prescription image preview and OCR in the browser using Tesseract.js (English and Arabic+English); extracted text is editable and can be sent to AI for general explanation
- Real AI chat through the Gemini API free tier (usage limits apply); optional speech input and spoken replies when browser support is available
- Emergency call link for Egypt ambulance 123
- Opt-in geolocation and nearby hospital/emergency map using Leaflet, OpenStreetMap and Overpass
- Basic PWA manifest and service-worker shell cache

## Run locally
Requirements: Node.js 20+ and a Gemini API key for real AI. The Gemini API has a limited free tier; availability and limits can change.
1. Extract the ZIP.
2. Open the folder in VS Code or a terminal.
3. Copy `.env.example` to `.env`.
4. Add your key to `.env`:
   GEMINI_API_KEY=your_key_here
5. Run `npm install`
6. Run `npm start`
7. Open http://localhost:3000

Keep `.env` private. Never paste the API key into the chat, frontend files, screenshots, or a public GitHub repository. A parent/guardian should help a minor set up API access and billing.

## Important boundaries
This is a complete functional learning prototype, not a certified healthcare product or a production-ready patient-record system.
- The AI is for general information only; it must not diagnose, prescribe, or change doses.
- Do not enter real sensitive health information. Profile and medicine data are saved in browser localStorage, not encrypted and not synchronized across devices.
- The prescription image and OCR are processed in the browser; no image is uploaded by this app. OCR can misread names and doses. Verify every result with a licensed pharmacist/doctor. Never use OCR output alone to take medicine.
- Notifications are checked while the website page is open. Browser/OS settings may block them; reminders are not guaranteed and may not fire when the tab/browser/device is closed or suspended. The app does not provide server push notifications.
- Nearby medical facility results depend on public OpenStreetMap/Overpass data and may be incomplete, stale, or unavailable. Confirm availability by phone.
- Geolocation normally requires HTTPS or localhost. The app requests it only after the user presses “Use my location”.
- `tel:123` opens the phone dialer where supported. In Egypt, call ambulance 123 for medical emergencies. Do not wait for the map or AI.
- The public AI endpoint has basic rate limiting. Before public deployment, add authentication, stronger abuse controls, monitoring, secret management, privacy/consent review, and secure infrastructure. Do not collect minors' health data.
- This website uses third-party CDN assets (Google Fonts, Leaflet, Tesseract.js) and OpenStreetMap map services; internet access is required for those features.
