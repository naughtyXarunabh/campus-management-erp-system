# 🎓 Campus Management ERP System

A comprehensive **Campus Management ERP System** built with modern technologies to streamline educational operations, student management, and administrative tasks for universities, colleges, and schools.

## 🎯 **Overview**

This enterprise-level Campus Management ERP System provides a complete solution for educational institutions to manage students, faculty, courses, grades, attendance, and administrative operations in one integrated platform.

## 🚀 **Features**

### **👨‍🎓 Student Portal**
- ✅ **Personal Dashboard** with academic overview
- ✅ **Grade Management** - View grades, GPA, transcripts
- ✅ **Assignment Tracking** - Submit assignments, view feedback
- ✅ **Attendance Monitoring** - Real-time attendance tracking
- ✅ **Course Registration** - Enroll in courses, view schedules
- ✅ **Fee Management** - View fees, payment history, online payments
- ✅ **Library Integration** - Book reservations, due dates
- ✅ **Timetable & Calendar** - Class schedules, exam dates
- ✅ **Notifications** - Announcements, deadlines, alerts

### **👨‍🏫 Faculty Portal**
- ✅ **Grade Management** - Upload marks, generate reports
- ✅ **Attendance Tracking** - Mark attendance, generate reports
- ✅ **Assignment Management** - Create, distribute, evaluate assignments
- ✅ **Course Management** - Manage course content, syllabus
- ✅ **Student Analytics** - Performance tracking, insights
- ✅ **Notice Board** - Post announcements, updates
- ✅ **Examination Management** - Create exams, schedule assessments
- ✅ **Communication Tools** - Message students, parents
- ✅ **Resource Sharing** - Upload study materials, resources

### **🏛️ Admin Portal**
- ✅ **Comprehensive Dashboard** - Institution-wide analytics
- ✅ **Student Management** - Admissions, records, transfers
- ✅ **Faculty Management** - Staff records, payroll, performance
- ✅ **Course Management** - Curriculum, departments, programs
- ✅ **Financial Management** - Fee collection, expenses, budgets
- ✅ **Reports & Analytics** - Academic, financial, operational reports
- ✅ **System Configuration** - Settings, permissions, customization
- ✅ **Inventory Management** - Assets, equipment, supplies
- ✅ **Event Management** - Campus events, activities, calendar

### **📱 Communication & Notifications**
- ✅ **Real-time Messaging** - Chat system for all users
- ✅ **Push Notifications** - Mobile and web notifications
- ✅ **Email Integration** - Automated email notifications
- ✅ **SMS Gateway** - SMS alerts for important updates
- ✅ **Announcement System** - Institution-wide announcements
- ✅ **Parent Portal** - Parent-teacher communication
- ✅ **Discussion Forums** - Course-specific discussions
- ✅ **Video Conferencing** - Integrated online classes

### **📊 Advanced Analytics**
- ✅ **Academic Performance** - Student progress tracking
- ✅ **Attendance Analytics** - Attendance patterns, trends
- ✅ **Financial Reports** - Revenue, expenses, profitability
- ✅ **Faculty Performance** - Teaching effectiveness metrics
- ✅ **Predictive Analytics** - Student success predictions
- ✅ **Custom Dashboards** - Role-based analytics views
- ✅ **Data Visualization** - Charts, graphs, interactive reports
- ✅ **Export Capabilities** - PDF, Excel, CSV exports

## 🏗️ **Architecture**

### **Backend (Node.js + Express)**
- **Framework**: Node.js 18+ with Express.js
- **Database**: PostgreSQL 15 with Prisma ORM
- **Authentication**: JWT with refresh tokens
- **API**: RESTful API with GraphQL support
- **Real-time**: Socket.IO for live updates
- **File Storage**: AWS S3 / Local storage
- **Task Queue**: Bull Queue with Redis

### **Frontend (React + TypeScript)**
- **Framework**: React 18 with TypeScript
- **State Management**: Redux Toolkit + RTK Query
- **UI Framework**: Material-UI (MUI) + Custom components
- **Charts**: Chart.js + Recharts for analytics
- **Forms**: React Hook Form with Yup validation
- **Routing**: React Router v6 with protected routes
- **PWA**: Progressive Web App capabilities

### **Database (PostgreSQL)**
- **Primary DB**: PostgreSQL 15
- **Cache**: Redis 7 for sessions and caching
- **Search**: Full-text search with PostgreSQL
- **Backup**: Automated daily backups
- **Migrations**: Prisma migrations

### **DevOps & Deployment**
- **Containerization**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus + Grafana
- **Logging**: Winston + ELK Stack
- **Security**: Helmet.js, rate limiting, CORS

## 📁 **Project Structure**

```
campus-management-erp/
├── backend/                     # Node.js backend
│   ├── src/
│   │   ├── controllers/        # Route controllers
│   │   ├── models/             # Database models (Prisma)
│   │   ├── routes/             # API routes
│   │   ├── middleware/         # Custom middleware
│   │   ├── services/           # Business logic
│   │   ├── utils/              # Utility functions
│   │   └── config/             # Configuration files
│   ├── prisma/                 # Database schema & migrations
│   ├── tests/                  # Backend tests
│   ├── package.json            # Node dependencies
│   └── Dockerfile              # Backend container
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/              # Page components
│   │   ├── store/              # Redux store
│   │   ├── services/           # API services
│   │   ├── hooks/              # Custom hooks
│   │   ├── utils/              # Utility functions
│   │   └── types/              # TypeScript types
│   ├── public/                 # Static assets
│   ├── package.json            # React dependencies
│   └── Dockerfile              # Frontend container
├── database/                   # Database scripts
│   ├── seeds/                  # Sample data
│   ├── backups/                # Backup scripts
│   └── migrations/             # Manual migrations
├── docs/                       # Documentation
│   ├── API.md                  # API documentation
│   ├── DEPLOYMENT.md           # Deployment guide
│   ├── USER_GUIDE.md           # User manual
│   └── ARCHITECTURE.md         # System architecture
├── scripts/                    # Utility scripts
│   ├── setup.sh               # Environment setup
│   ├── deploy.sh              # Deployment script
│   └── backup.sh              # Backup script
├── mobile/                     # React Native mobile app
│   ├── src/                   # Mobile app source
│   ├── android/               # Android build
│   ├── ios/                   # iOS build
│   └── package.json           # Mobile dependencies
├── docker-compose.yml          # Docker configuration
├── docker-compose.prod.yml     # Production Docker config
└── README.md                  # This file
```

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 18+
- PostgreSQL 15+
- Redis 7+
- Docker & Docker Compose (recommended)

### **Installation**

#### **1. Clone the Repository**
```bash
git clone https://github.com/naughtyXarunabh/campus-management-erp-system.git
cd campus-management-erp-system
```

#### **2. Environment Setup**
```bash
# Copy environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Edit environment variables
nano backend/.env
nano frontend/.env
```

#### **3. Using Docker (Recommended)**
```bash
# Start all services
docker-compose up -d

# Run database migrations
docker-compose exec backend npm run db:migrate

# Seed database with sample data
docker-compose exec backend npm run db:seed

# Create admin user
docker-compose exec backend npm run create-admin
```

#### **4. Manual Setup**

**Backend Setup:**
```bash
cd backend

# Install dependencies
npm install

# Setup database
npm run db:migrate
npm run db:seed

# Start development server
npm run dev
```

**Frontend Setup:**
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

## 🌐 **Access Points**

- **Student Portal**: http://localhost:3000/student
- **Faculty Portal**: http://localhost:3000/faculty
- **Admin Portal**: http://localhost:3000/admin
- **API Documentation**: http://localhost:5000/api-docs
- **Backend API**: http://localhost:5000
- **Database**: localhost:5432
- **Redis**: localhost:6379

## 👥 **User Roles & Permissions**

### **🎓 Student**
- View grades, assignments, attendance
- Submit assignments and projects
- Access course materials and resources
- Communicate with faculty and peers
- Manage personal profile and settings
- View timetable and exam schedules

### **👨‍🏫 Faculty**
- Manage courses and students
- Upload grades and attendance
- Create and distribute assignments
- Post announcements and notices
- Generate academic reports
- Communicate with students and parents

### **🏛️ Admin**
- Full system access and configuration
- Manage users, courses, and departments
- Generate comprehensive reports
- Monitor system performance
- Handle admissions and registrations
- Manage financial operations

### **👨‍💼 Staff**
- Department-specific access
- Student support functions
- Administrative task management
- Limited reporting capabilities
- Communication tools access

## 📊 **Key Modules**

### **1. Academic Management**
```javascript
// Key Features
- Course catalog and curriculum management
- Grade book with weighted categories
- Assignment and project tracking
- Examination scheduling and management
- Transcript generation
- Academic calendar integration
```

### **2. Student Information System**
```javascript
// Key Features
- Student registration and enrollment
- Personal and academic records
- Attendance tracking and reporting
- Fee management and payment processing
- Parent/guardian information
- Transfer and withdrawal processing
```

### **3. Faculty Management**
```javascript
// Key Features
- Faculty profiles and qualifications
- Course assignment and scheduling
- Performance evaluation system
- Payroll and benefits management
- Professional development tracking
- Research and publication records
```

### **4. Communication Hub**
```javascript
// Key Features
- Multi-channel messaging system
- Push notifications and alerts
- Email and SMS integration
- Discussion forums and chat
- Video conferencing integration
- Parent-teacher communication portal
```

### **5. Analytics & Reporting**
```javascript
// Key Features
- Real-time dashboards for all roles
- Academic performance analytics
- Financial reporting and budgeting
- Attendance and engagement metrics
- Predictive analytics for student success
- Custom report builder
```

## 📈 **Dashboard Features**

### **📊 Student Dashboard**
- Academic progress overview
- Upcoming assignments and exams
- Attendance summary
- Grade trends and GPA
- Course schedule and calendar
- Recent announcements

### **👨‍🏫 Faculty Dashboard**
- Class performance metrics
- Attendance statistics
- Assignment submission rates
- Student engagement analytics
- Course completion progress
- Upcoming deadlines

### **🏛️ Admin Dashboard**
- Institution-wide KPIs
- Enrollment and retention rates
- Financial performance metrics
- Faculty and staff analytics
- System usage statistics
- Operational efficiency metrics

## 🔒 **Security Features**

### **Data Protection**
- **Encryption**: AES-256 for sensitive data
- **Authentication**: JWT with refresh tokens
- **Authorization**: Role-based access control (RBAC)
- **Audit Logging**: Comprehensive activity tracking
- **Data Backup**: Automated daily backups
- **FERPA Compliance**: Educational data protection

### **API Security**
- **Rate Limiting**: Prevent API abuse
- **CORS Configuration**: Secure cross-origin requests
- **Input Validation**: Comprehensive data validation
- **SQL Injection Protection**: Parameterized queries
- **XSS Prevention**: Content Security Policy
- **HTTPS Enforcement**: SSL/TLS encryption

## 🚀 **Deployment Options**

### **Cloud Deployment**
- **AWS**: ECS, RDS, ElastiCache, S3
- **Google Cloud**: GKE, Cloud SQL, Memorystore
- **Azure**: Container Instances, PostgreSQL, Redis Cache
- **DigitalOcean**: Droplets, Managed Databases

### **On-Premise Deployment**
- **Docker Swarm**: Container orchestration
- **Kubernetes**: Advanced orchestration
- **Traditional**: VM-based deployment
- **Hybrid**: Cloud + on-premise setup

## 🧪 **Testing**

```bash
# Backend tests
cd backend
npm test
npm run test:coverage

# Frontend tests
cd frontend
npm test
npm run test:coverage

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e
```

## 📚 **API Documentation**

### **Key Endpoints**

#### **Authentication**
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/logout` - User logout

#### **Students**
- `GET /api/students` - List students
- `POST /api/students` - Create student
- `GET /api/students/:id` - Get student details
- `PUT /api/students/:id` - Update student

#### **Courses**
- `GET /api/courses` - List courses
- `POST /api/courses` - Create course
- `GET /api/courses/:id/students` - Get enrolled students
- `POST /api/courses/:id/enroll` - Enroll student

#### **Grades**
- `GET /api/grades/student/:id` - Get student grades
- `POST /api/grades` - Submit grades
- `PUT /api/grades/:id` - Update grade

#### **Attendance**
- `GET /api/attendance/student/:id` - Get attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance/reports` - Attendance reports

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 **Support**

- **Documentation**: [docs/](docs/)
- **Issues**: [GitHub Issues](https://github.com/naughtyXarunabh/campus-management-erp-system/issues)
- **Email**: support@campus-erp.com
- **Discord**: [Join our community](https://discord.gg/campus-erp)

## 🙏 **Acknowledgments**

- Node.js and Express.js communities
- React and TypeScript communities
- PostgreSQL and Redis teams
- All contributors and educational institutions

---

**Built with ❤️ for educational institutions to provide better learning experiences and streamlined operations.**

## 🎯 **Roadmap**

### **Phase 1 (Current)**
- ✅ Core student, faculty, and admin portals
- ✅ Grade and attendance management
- ✅ Basic reporting and analytics
- ✅ Notification system

### **Phase 2 (Next)**
- 📱 Mobile application (React Native)
- 🎥 Video conferencing integration
- 📚 Learning Management System (LMS)
- 🤖 AI-powered analytics

### **Phase 3 (Future)**
- 🌐 Multi-tenant architecture
- 📊 Advanced predictive analytics
- 🔗 Third-party integrations
- 🎓 Alumni management system
