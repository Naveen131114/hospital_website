# Fatima Hospital website

React + Vite + Tailwind CSS v4 + lucide-react. Needs Node.js 18 or newer (20+ recommended).

    npm install
    npm run dev      # local development
    npm run build    # production files in dist/

## Where to edit
- Text, contacts, services, gallery: `src/data/hospital.js`
- Counter numbers: `src/components/Stats.jsx`
- Colours and animations: `src/index.css`
- Photos: `public/images/` (see the README.txt there)

## Check before going live
- Confirm the wording written for the site: hero paragraph, About text and the "What a visit looks like" steps.
- The appointment form opens WhatsApp with the details filled in. Nothing is stored or sent by the website itself.
- Check that the embedded map shows the right location. The Directions card uses your own map link.

## Hero doctor images
Add `doctor-female.png` and `doctor-male.png` (transparent background) to `public/images/`.
Drawn figures are shown until then. Keep the "Illustrative image" note for AI-generated people.
