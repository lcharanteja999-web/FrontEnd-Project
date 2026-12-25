# NEONCORE – Gamer Sign-up Form

A futuristic, gaming-inspired registration form built using HTML, CSS, and JavaScript. NEONCORE provides a modern registration experience with real-time form validation, password strength checking, and a responsive user interface.

## 🚀 Features

- **Responsive Design:** Works across desktop, tablet, and mobile devices.
- **Callsign Validation:** Accepts 3–20 characters using letters, numbers, underscores, and hyphens.
- **Email Validation:** Checks whether the entered email address is valid.
- **Password Validation:** Requires a minimum of 8 characters.
- **Password Strength Indicator:** Displays Weak, Fair, Good, or Strong.
- **Confirm Password:** Checks whether both passwords match.
- **Show/Hide Password:** Allows users to toggle password visibility.
- **Terms & Conditions:** Requires users to accept the terms before submission.
- **Real-time Status Updates:** Displays the validation status of each field.
- **Ready Counter:** Tracks how many of the five registration requirements are completed.
- **Error Handling:** Displays appropriate validation messages.
- **Success Screen:** Displays a confirmation message after successful form validation.

## 🛠️ Technologies Used

- HTML5 – Structure of the registration form.
- CSS3 – Styling, layout, and responsive design.
- JavaScript – Form validation and interactive functionality.
- Google Fonts – Orbitron and JetBrains Mono.

## 📂 Project Structure

```text
NEONCORE/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   └── images/
│       ├── logo.svg
│       └── favicon-32x32.png
│
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder:

```bash
cd NEONCORE
```

3. Open `index.html` in your browser or use the VS Code Live Server extension.

## 📋 Form Validation Rules

| Field | Validation |
|---|---|
| Callsign | 3–20 characters |
| Email | Valid email format |
| Password | Minimum 8 characters |
| Confirm Password | Must match the password |
| Terms | Must be accepted |

## 🎨 Design

The project uses a futuristic gaming-inspired interface featuring:

- Dark navy background.
- Neon lime green highlights.
- Orbitron typography for headings.
- JetBrains Mono for body text.
- Responsive two-column desktop layout.
- Single-column tablet and mobile layout.

## 📱 Responsive Design

The interface is designed to support:

- Desktop: 1440px
- Tablet: 768px
- Mobile: 375px

The layout is also designed to adapt to smaller screens.

## 📌 Future Improvements

- Connect the registration form to a Node.js and Express backend.
- Store user information in MongoDB.
- Implement secure password hashing using bcrypt.
- Add JWT-based authentication.
- Implement actual login functionality.
- Add stronger password validation and security checks.

## 👨‍💻 Author

**Your Name**

Frontend Development Project

## 📄 Acknowledgements

- [Frontend Mentor](https://www.frontendmentor.io/) – Design challenge and inspiration.
- [Google Fonts](https://fonts.google.com/) – Typography.
