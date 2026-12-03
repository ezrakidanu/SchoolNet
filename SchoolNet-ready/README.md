# SchoolNet

SchoolNet is a client-side school community workspace with separate Administrator, Teacher, Student, Guidance & Counseling, and General User portals. It uses browser `localStorage` and does not include a server or database; the demo accounts and school data are therefore intended for evaluation, not production use with real student records.

The welcome screen includes a one-tap demo portal chooser for each available role, with the optional Counselor entry shown only while Guidance & Counseling is enabled. The mobile-first visual system and custom SchoolNet artwork are bundled locally; no external images or fonts are required at runtime.

## Run locally

Open `index.html` in a browser, or serve this folder over HTTP:

```sh
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Administrator | `admin@schoolnet.app` | `admin123` |
| Teacher | `teacher@schoolnet.app` | `teacher123` |
| Student | `student@schoolnet.app` | `student123` |
| Counselor | `counselor@schoolnet.app` | `counselor123` |
| General User | `general@schoolnet.app` | `general123` |

A pending teacher registration is included for testing: `tunde.bakare@mail.com` / `pass1234`.

## Portals and workflows

- **Administrator:** approve or reject registrations, manage roles and accounts, publish and remove announcements, inspect rating analytics, edit the school profile, toggle Guidance & Counseling, and reset demo data.
- **Teacher:** view assigned classes and rosters, enroll students, post assignments and notices, record attendance, add progress notes, and message students.
- **Student:** view timetable, announcements and assignments; message teachers; submit or update one school rating; and request confidential counseling while that module is enabled.
- **Guidance & Counseling:** counselors triage confidential student requests, update status, add case notes, and schedule check-ins. The administrator toggle hides student/counselor module navigation and prevents requests when disabled.
- **General User:** view public school information, announcements, and ratings; submit or update one community rating. Private academic and counseling views are not part of this portal.

New registrations are pending until an Administrator approves them. Ratings are limited to one editable review per account to avoid accidental duplicate counting.

## Android APK with GitHub Actions

Push the repository to GitHub on `main` or `master`, or manually run **Build SchoolNet Android APK** from the Actions tab. The workflow installs pinned Capacitor dependencies, creates the Android wrapper if it is not already committed, syncs the web app, builds a **debug APK**, and uploads it as the `SchoolNet-APK` artifact.

To build locally after installing Node.js 20+, Java 21, Python 3, and Pillow:

```sh
npm ci
npm run android:debug
```

`capacitor.config.json` intentionally keeps `webDir: "."` for the requested root layout. The build helper stages the app entry files and local art into `www/` and temporarily switches the config during sync, because Capacitor rejects `webDir: "."`; it restores the root config after the build. The Android resource helper derives legacy and adaptive launcher icons and portrait/landscape launch screens from the source artwork on every build. The client-only app stores data on the device/browser and does not sync between users or devices.

## Project files

- `index.html` — app entry point; loads `styles.css` and `app.js`
- `styles.css` — responsive mobile and desktop UI
- `app.js` — app state, role portals, and interactions
- `capacitor.config.json` — Capacitor app identity and root web directory
- `package.json` / `package-lock.json` — pinned Capacitor dependencies
- `scripts/build-android.sh` — stages web files and builds the Android wrapper
- `scripts/prepare-android-assets.py` — generates native launcher and launch-screen assets
- `assets/` — original SchoolNet mark and local school-community hero media
- `.github/workflows/build-apk.yml` — automated debug APK build
