🎵 Music Explorer

A modern React-based music discovery web application that allows users to explore, search, and stream trending, new, and top-rated tracks from the Jamendo API.
Built with React.js, Bootstrap, and modern UI/UX principles, this project provides a seamless and responsive listening experience.

🚀 Features

🎶 Browse Categories: Explore Trending, New, Top, Classical, and Party music.

🔍 Smart Search: Instantly find your favorite songs using Jamendo’s live search API.

⚡ Fast Navigation: Dynamic category switching with optimized data fetching.

📱 Fully Responsive: Works beautifully on desktops, tablets, and mobile devices.

🧭 Smooth Routing: Powered by React Router for seamless page transitions.

🎧 Interactive UI: Each music card offers instant playback preview capability.

🌙 Modern Design: Built using CSS Modules + Bootstrap with clean, elegant visuals.

🛠️ Tech Stack
Category Technologies
Frontend React.js (Hooks, Props, Functional Components)
Styling CSS Modules, Bootstrap 5, Font Awesome
Routing React Router DOM
API Jamendo Public API (JSON)
State Handling React useState, useEffect Hooks
Deployment GitHub Pages / Vercel / Netlify Ready
📂 Folder Structure
src/
├── components/
│ ├── Home/
│ │ ├── Home.js
│ │ └── Home.module.css
│ ├── Navbar/
│ │ ├── Navbar.js
│ │ └── Navbar.module.css
│ ├── View/
│ ├── About/
│ ├── Login/
│ ├── Signup/
│ └── Logout/
├── App.js
├── App.css
└── index.js

⚙️ Installation

Clone the repository

git clone https://github.com/saadkhan86/music-explorer.git

Navigate to project directory

cd music

Install dependencies

npm install

Run the project

npm start

Build for production

npm run build

🔗 API Reference

Jamendo API Endpoint:

https://api.jamendo.com/v3.0/tracks/?client_id=YOUR_CLIENT_ID&format=json

You can sort by popularity_total, releasedate_desc, popularity_week, downloads_week, etc.

Use namesearch parameter for search queries.

🧩 Key Components
Component Description
Home.js Displays music categories, fetches data, and handles dynamic content updates.
Navbar.js Provides global navigation and search functionality.
View.js Displays detailed information about selected songs.
About.js Describes the purpose, features, and author details.
💡 Future Enhancements

🎵 Add user authentication with Firebase or JWT.

❤️ Implement “Favorites” playlist and save functionality.

🌍 Multi-language support.

🎤 Integration with Spotify/Last.fm APIs.

👨‍💻 Author

Developed by Saad Khan

MERN Stack Developer | React Enthusiast | Passionate about building scalable web apps.

📫 Contact: GitHub
| LinkedIn

🪪 License

This project is licensed under the MIT License.
You are free to modify, distribute, and use it with attribution.

🌟 Support

If you like this project, please ⭐ the repo and follow @saadkhan86
on GitHub.
Your support helps me continue creating open-source projects!
