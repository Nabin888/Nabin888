# MindSpace - Mental Wellness Tracking Application

![MindSpace Logo](https://img.shields.io/badge/MindSpace-Mental%20Wellness-blue?style=for-the-badge&logo=heart)
![React](https://img.shields.io/badge/React-18.0.0-blue?style=flat&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-16.0.0-green?style=flat&logo=node.js)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange?style=flat&logo=mysql)

A comprehensive mental wellness tracking application that helps users monitor their daily mental health metrics, journal their thoughts, and connect with a supportive community.

## 🌟 Features

### User Features
- **Daily Mental Health Tracking**: Mood, stress, sleep, focus, and anxiety monitoring
- **Journal Entries**: Text-based reflection with guided prompts
- **Progress Analytics**: Visual charts and trend analysis
- **Entry History**: Complete history with search and filter capabilities
- **Community Forum**: User discussions and support
- **Resource Library**: Educational content and mental health resources
- **Emergency Support**: Crisis resources and help hotlines

### Admin Features
- **User Management**: Comprehensive user administration
- **Content Management**: Blog posts, resources, and testimonials
- **System Analytics**: Performance monitoring and reporting
- **Security Management**: Access control and threat monitoring

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/mindspace.git
cd mindspace
```

2. **Set up the backend**
```bash
cd backend
npm install
cp env.example .env
# Edit .env with your database credentials
```

3. **Set up the database**
```bash
mysql -u root -p < ../mindspace_database.sql
```

4. **Start the backend server**
```bash
npm start
```

5. **Set up the frontend**
```bash
cd ../frontend
npm install
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📁 Project Structure

```
MindSpace/
├── backend/                 # Node.js/Express.js API
│   ├── index.js            # Main server file
│   ├── db.js               # Database connection
│   ├── test/               # API tests
│   └── package.json        # Backend dependencies
├── frontend/               # React.js application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React Context
│   │   └── App.js          # Main app component
│   └── package.json        # Frontend dependencies
├── mindspace_database.sql  # Database schema
└── README.md              # This file
```

## 🛠️ Technology Stack

### Frontend
- **React.js**: Modern JavaScript library for building user interfaces
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **React Context API**: State management

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MySQL**: Relational database
- **bcrypt**: Password hashing
- **CORS**: Cross-origin resource sharing

### Development Tools
- **Jest**: Testing framework
- **Supertest**: HTTP assertion library
- **Git**: Version control

## 📊 API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User authentication

### Daily Tracking
- `POST /api/daily-tracking` - Save daily entry
- `GET /api/daily-tracking/:user_id` - Get user history
- `GET /api/daily-tracking/:user_id/today` - Get today's entry
- `GET /api/daily-tracking/:user_id/weekly` - Get weekly summary

### Content
- `GET /api/blogs` - Get blog posts
- `GET /api/testimonials` - Get testimonials

### Health Checks
- `GET /health` - Server health
- `GET /health/db` - Database health

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=mindspace
PORT=5000
NODE_ENV=development
```

## 📱 Screenshots

### User Dashboard
![User Dashboard](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=User+Dashboard)

### Admin Panel
![Admin Panel](https://via.placeholder.com/800x400/059669/FFFFFF?text=Admin+Panel)

### Analytics
![Analytics](https://via.placeholder.com/800x400/DC2626/FFFFFF?text=Analytics)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React.js community for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- MySQL community for the robust database system
- Mental health advocates for inspiration and guidance

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation wiki

---

**Made with ❤️ for mental wellness**

**Last Updated:** August 2024  
**Version:** 1.0.0 