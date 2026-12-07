# Reusable Hotel Experience Demonstration

A lightweight HTML/CSS/JavaScript hospitality concept by TRACI Digital Agency. The project is designed to be personalised for different hotel properties from one configuration file.

## Run locally

From this folder, run:

```powershell
py -m http.server 8000
```

Open `http://localhost:8000`.

## Personalise a property

Edit `config/hotel.config.js`. This is the main client-personalisation surface; ordinary hotel changes should not require editing `index.html`.

### Property identity

In `hotel`, update:
- `name`, `shortName`, `monogram`
- `tagline`, `description`
- `heroTitle`, `heroEyebrow`
- `primaryAction`, `secondaryAction`
- `supportHeading`, `supportCopy`
- navigation labels and operations labels

`heroTitle` accepts a deliberate `<br>` for a line break. Keep other text values as plain text.

### Brand system and imagery

In `brand`, update the CSS variable values under `colors` and the font stacks under `fonts`. Use complete image URLs in `images.hero` and `images.guest`; leave them blank to use the built-in illustrative imagery.

### Branded guest experience

In `guestExperience`, update:
- `label` (for example, `Empire Guest`)
- `descriptor`, `greeting`, `welcomeMessage`
- `heading`, `sectionIntro`, `panelEyebrow`
- `persona.name` and `persona.title`
- `persona.avatar` (optional image URL)
- `services` (array of `{ name, description }` objects)

The persona is presented as one line: **Persona name — Persona title**. The monogram is not inserted into that text. The avatar is optional.

Example values:

```js
label: "Empire Guest",
descriptor: "Your imperial concierge",
greeting: "Welcome to the Empire",
persona: {
  name: "Emperor Nero",
  title: "Your Imperial Host",
  monogram: "EN",
  avatar: ""
}
```

### Explore spaces and rooms

Edit `window.HOTEL_CONFIG.spaces` and `window.HOTEL_CONFIG.rooms` near the bottom of `config/hotel.config.js`.

Each space/room supports:
- `name`, `kind` or `tag`, `desc`
- `images`: five Unsplash photo IDs used by the guided five-view panorama simulation
- `views`: five corresponding view labels
- `features`: room feature labels (rooms)
- Optional `hotspots`: per-view `{ title, detail }` content

Keep `images` and `views` aligned. The room tour blends five still images; it is not a captured 360-degree panorama.

## What is simulated

This is a client demonstration, not a live hotel platform. Reservation flows, guest-service requests, room/task updates, arrivals, operational figures and intelligence architecture are illustrative/local interactions. They are not sent to hotel staff, a booking engine, payment processor or property-management system. No operational metrics should be presented as actual hotel performance.

## Client preparation checklist

1. Duplicate the project folder for the client.
2. Update `config/hotel.config.js` with approved property identity and copy.
3. Replace illustrative room/space imagery with client-approved photographs.
4. Update room categories, features, spaces and guest services.
5. Review every screen at desktop and mobile widths.
6. Confirm all sample data is clearly labelled and remove any unsupported claims.
7. Test navigation, guest interactions, room tours and Operations interactions.
8. Deploy only the reviewed client-specific copy.

## Deployment

The project is static and can be hosted on Vercel. Do not include `.env.local`, credentials, `.git` internals or local Vercel metadata in a client handoff archive. No deployment is performed by this project package.
