import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Paper,
  IconButton,
} from '@mui/material';
import {
  School,
  Assignment,
  EventNote,
  TrendingUp,
  Notifications,
  CalendarToday,
  Grade,
  AttachMoney,
  BookmarkBorder,
  AccessTime,
  CheckCircle,
  Warning,
} from '@mui/icons-material';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
);

// Mock data - In real app, this would come from API
const mockStudentData = {
  profile: {
    name: 'John Doe',
    studentId: 'STU-2023-001',
    program: 'Computer Science',
    semester: 6,
    avatar: '/api/placeholder/150/150',
    gpa: 3.75,
    totalCredits: 120,
    completedCredits: 90,
  },
  recentGrades: [
    { course: 'Data Structures', grade: 'A', credits: 4, date: '2023-11-15' },
    { course: 'Database Systems', grade: 'A-', credits: 3, date: '2023-11-10' },
    { course: 'Web Development', grade: 'B+', credits: 3, date: '2023-11-05' },
    { course: 'Software Engineering', grade: 'A', credits: 4, date: '2023-10-28' },
  ],
  upcomingAssignments: [
    { title: 'Machine Learning Project', course: 'ML', dueDate: '2023-12-15', status: 'pending' },
    { title: 'Database Design', course: 'DBMS', dueDate: '2023-12-10', status: 'in-progress' },
    { title: 'React Application', course: 'Web Dev', dueDate: '2023-12-08', status: 'submitted' },
  ],
  attendanceData: {
    overall: 92,
    courses: [
      { name: 'Data Structures', percentage: 95 },
      { name: 'Database Systems', percentage: 88 },
      { name: 'Web Development', percentage: 94 },
      { name: 'Software Engineering', percentage: 90 },
    ],
  },
  notifications: [
    { id: 1, title: 'New Assignment Posted', message: 'Machine Learning Project due Dec 15', time: '2 hours ago', type: 'assignment' },
    { id: 2, title: 'Grade Published', message: 'Data Structures final exam grade available', time: '1 day ago', type: 'grade' },
    { id: 3, title: 'Fee Reminder', message: 'Semester fee payment due in 5 days', time: '2 days ago', type: 'fee' },
  ],
  upcomingClasses: [
    { course: 'Machine Learning', time: '09:00 AM', room: 'CS-101', instructor: 'Dr. Smith' },
    { course: 'Database Systems', time: '11:00 AM', room: 'CS-102', instructor: 'Prof. Johnson' },
    { course: 'Web Development', time: '02:00 PM', room: 'CS-103', instructor: 'Dr. Brown' },
  ],
  feeStatus: {
    totalFee: 5000,
    paidAmount: 3000,
    pendingAmount: 2000,
    dueDate: '2023-12-20',
  },
};

const StudentDashboard: React.FC = () => {
  const [studentData, setStudentData] = useState(mockStudentData);

  useEffect(() => {
    // In real app, fetch student data from API
    // fetchStudentDashboardData();
  }, []);

  // Chart configurations
  const gradeProgressData = {
    labels: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Current'],
    datasets: [
      {
        label: 'GPA',
        data: [3.2, 3.4, 3.6, 3.7, 3.8, 3.75],
        borderColor: '#1976d2',
        backgroundColor: 'rgba(25, 118, 210, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const attendanceData = {
    labels: studentData.attendanceData.courses.map(course => course.name),
    datasets: [
      {
        data: studentData.attendanceData.courses.map(course => course.percentage),
        backgroundColor: ['#4caf50', '#ff9800', '#2196f3', '#9c27b0'],
        borderWidth: 0,
      },
    ],
  };

  const creditProgressData = {
    labels: ['Completed', 'Remaining'],
    datasets: [
      {
        data: [studentData.profile.completedCredits, studentData.profile.totalCredits - studentData.profile.completedCredits],
        backgroundColor: ['#4caf50', '#e0e0e0'],
        borderWidth: 0,
      },
    ],
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return '#4caf50';
      case 'A-': return '#8bc34a';
      case 'B+': return '#ff9800';
      case 'B': return '#ff9800';
      case 'B-': return '#ff5722';
      default: return '#f44336';
    }
  };

  const getAssignmentStatusColor = (status: string) => {
    switch (status) {
      case 'submitted': return 'success';
      case 'in-progress': return 'warning';
      case 'pending': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome back, {studentData.profile.name}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's your academic overview for today
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Profile Card */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Avatar
                src={studentData.profile.avatar}
                sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }}
              >
                {studentData.profile.name.charAt(0)}
              </Avatar>
              <Typography variant="h6" gutterBottom>
                {studentData.profile.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {studentData.profile.studentId}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {studentData.profile.program} • Semester {studentData.profile.semester}
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="h4" color="primary" gutterBottom>
                  {studentData.profile.gpa}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Current GPA
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12} md={8}>
          <Grid container spacing={2}>
            <Grid item xs={6} sm={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <School color="primary" sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="h6">{studentData.profile.completedCredits}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Credits Earned
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <EventNote color="success" sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="h6">{studentData.attendanceData.overall}%</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Attendance
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Assignment color="warning" sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="h6">{studentData.upcomingAssignments.length}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Assignments
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <AttachMoney color="error" sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="h6">${studentData.feeStatus.pendingAmount}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pending Fees
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* GPA Progress Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Academic Progress
              </Typography>
              <Box sx={{ height: 300 }}>
                <Line
                  data={gradeProgressData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'top' as const,
                      },
                      title: {
                        display: true,
                        text: 'GPA Trend Over Semesters',
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: false,
                        min: 3.0,
                        max: 4.0,
                      },
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Credit Progress */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Credit Progress
              </Typography>
              <Box sx={{ height: 200, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Doughnut
                  data={creditProgressData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom' as const,
                      },
                    },
                  }}
                />
              </Box>
              <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  {studentData.profile.completedCredits} of {studentData.profile.totalCredits} credits completed
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={(studentData.profile.completedCredits / studentData.profile.totalCredits) * 100}
                  sx={{ mt: 1 }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Grades */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Grades
              </Typography>
              <List>
                {studentData.recentGrades.map((grade, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemIcon>
                        <Grade sx={{ color: getGradeColor(grade.grade) }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={grade.course}
                        secondary={`${grade.credits} credits • ${grade.date}`}
                      />
                      <Chip
                        label={grade.grade}
                        size="small"
                        sx={{
                          backgroundColor: getGradeColor(grade.grade),
                          color: 'white',
                        }}
                      />
                    </ListItem>
                    {index < studentData.recentGrades.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Assignments */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Upcoming Assignments
              </Typography>
              <List>
                {studentData.upcomingAssignments.map((assignment, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemIcon>
                        {assignment.status === 'submitted' ? (
                          <CheckCircle color="success" />
                        ) : assignment.status === 'in-progress' ? (
                          <AccessTime color="warning" />
                        ) : (
                          <Warning color="error" />
                        )}
                      </ListItemIcon>
                      <ListItemText
                        primary={assignment.title}
                        secondary={`${assignment.course} • Due: ${assignment.dueDate}`}
                      />
                      <Chip
                        label={assignment.status}
                        size="small"
                        color={getAssignmentStatusColor(assignment.status) as any}
                        variant="outlined"
                      />
                    </ListItem>
                    {index < studentData.upcomingAssignments.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Today's Schedule */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Today's Classes
              </Typography>
              <List>
                {studentData.upcomingClasses.map((classItem, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemIcon>
                        <CalendarToday color="primary" />
                      </ListItemIcon>
                      <ListItemText
                        primary={classItem.course}
                        secondary={`${classItem.time} • ${classItem.room} • ${classItem.instructor}`}
                      />
                    </ListItem>
                    {index < studentData.upcomingClasses.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Notifications */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Notifications
              </Typography>
              <List>
                {studentData.notifications.map((notification) => (
                  <React.Fragment key={notification.id}>
                    <ListItem>
                      <ListItemIcon>
                        <Notifications color="primary" />
                      </ListItemIcon>
                      <ListItemText
                        primary={notification.title}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {notification.message}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {notification.time}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    <Divider />
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Fee Status */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Fee Status
              </Typography>
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} md={3}>
                  <Typography variant="body2" color="text.secondary">
                    Total Fee
                  </Typography>
                  <Typography variant="h5">
                    ${studentData.feeStatus.totalFee}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Typography variant="body2" color="text.secondary">
                    Paid Amount
                  </Typography>
                  <Typography variant="h5" color="success.main">
                    ${studentData.feeStatus.paidAmount}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Typography variant="body2" color="text.secondary">
                    Pending Amount
                  </Typography>
                  <Typography variant="h5" color="error.main">
                    ${studentData.feeStatus.pendingAmount}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Typography variant="body2" color="text.secondary">
                    Due Date
                  </Typography>
                  <Typography variant="h6">
                    {studentData.feeStatus.dueDate}
                  </Typography>
                </Grid>
              </Grid>
              <Box sx={{ mt: 2 }}>
                <LinearProgress
                  variant="determinate"
                  value={(studentData.feeStatus.paidAmount / studentData.feeStatus.totalFee) * 100}
                  sx={{ height: 8, borderRadius: 4 }}
                />
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {Math.round((studentData.feeStatus.paidAmount / studentData.feeStatus.totalFee) * 100)}% paid
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentDashboard;
