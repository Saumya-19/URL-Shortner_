# 🔗 URL Shortener

A full-stack **MERN-based URL Shortener** that converts long URLs into short, shareable links. The application also generates a **QR Code** for every shortened URL, allowing users to quickly access or share links by scanning or downloading the QR code.

## 🚀 Features

- 🔗 Shorten long URLs instantly
- ⚡ Generate unique short links
- 📱 QR Code generation for every shortened URL
- ⬇️ Download QR Code as an image
- 🎨 Responsive and user-friendly interface
- 💾 Store URLs securely in MongoDB
- 🔄 Redirect users to the original URL seamlessly

## 🛠️ Tech Stack

### Frontend
- React.js
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Other Tools & Libraries
- QR Code Generator
- Axios
- Mongoose
- CORS
- Dotenv

## 📂 Project Structure

```
url-shortener/
│── client/
│── server/
│── README.md
```

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/url-shortener.git
```

### 2. Navigate to the Project

```bash
cd url-shortener
```

### 3. Install Dependencies

#### Frontend

```bash
cd client
npm install
```

#### Backend

```bash
cd ../server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
BASE_URL=http://localhost:5000
```

### 5. Start the Application

#### Backend

```bash
cd server
npm start
```

#### Frontend

```bash
cd client
npm run dev
```

## 💡 How It Works

1. Paste a long URL.
2. Click **Shorten URL**.
3. Receive a unique shortened link.
4. Generate a QR Code automatically.
5. Download the QR Code or share the shortened link.
6. Opening the short URL redirects to the original website.

## 📸 Screenshots

> Add screenshots of:
- Home Page
- Generated Short URL
- QR Code Generation
- QR Code Download

## 🌟 Future Enhancements

- User Authentication
- Custom URL Aliases
- Click Analytics Dashboard
- URL Expiration
- Password-Protected Links
- Copy-to-Clipboard Button
- Dark Mode

## 👨‍💻 Author

**Saumya Shukla**

---

⭐ If you found this project useful, consider giving it a star!
