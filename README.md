# Skill Assessment Web Application

A simple, browser-based online quiz platform built with vanilla HTML, CSS, and JavaScript. This application allows students to take skill assessments in different subjects and administrators to manage questions.

## 🎯 Features

- **Student Portal**: Login, take quizzes, and view results
- **Admin Panel**: Add and manage quiz questions
- **Multiple Subjects**: Currently supports Python, SQL, and Java assessments
- **Timer Functionality**: Optional timed exams with progress tracking
- **Local Storage**: Data persistence using browser's localStorage
- **Responsive Design**: Mobile-friendly interface with Bootstrap

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs directly in browser

### Running the Application
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Navigate through the application using the provided links

### Project Structure
```
skill-assessment/
├── index.html          # Landing page
├── login.html          # Student login
├── register.html       # Student registration
├── dashboard.html      # Test selection interface
├── test.html           # Quiz interface
├── result.html         # Results display
├── admin.html          # Admin panel for question management
├── CSS/
│   └── style.css       # Custom styling
└── js/
    └── script.js       # Core application logic
```

## 🛠️ Development

### Technologies Used
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Bootstrap 5.3.3, Custom CSS with animations
- **Data Storage**: Browser localStorage API
- **Font**: Google Fonts (Poppins)

### Key Files Overview

#### `js/script.js`
Contains the core application logic including:
- Quiz functionality and scoring
- LocalStorage data management
- Form validation and submission handling
- Timer implementation for timed exams

#### `admin.html`
Admin interface for managing quiz questions:
- Add new questions to any subject
- Questions are stored in localStorage
- Simple form validation

#### `test.html`
Quiz interface with dynamic question loading:
- Loads questions based on URL parameters
- Supports timed and untimed modes
- Real-time progress tracking

## 👥 User Roles

### Students
1. **Login/Register**: Create an account using name as identifier
2. **Take Tests**: Select from available subjects (Python, SQL, Java)
3. **View Results**: See immediate score feedback
4. **Retake Tests**: Can take tests multiple times

### Administrators
1. **Access Admin Panel**: Navigate to `admin.html`
2. **Add Questions**: Create new quiz questions for any subject
3. **Manage Content**: Questions are stored and retrieved from localStorage

## 📝 Adding New Subjects

To add a new subject to the assessment platform:

1. **Update Dashboard** (`dashboard.html`):
   - Add a new card in the dashboard grid
   - Set the href to `test.html?subject=yoursubjectname`

2. **Add Questions via Admin Panel**:
   - Navigate to `admin.html`
   - Fill in the form with your new subject name
   - Add questions with options and correct answers

3. **Example Admin Form Entry**:
   ```
   Subject: webdev
   Question: What does HTML stand for?
   Option A: Hyper Text Markup Language
   Option B: High Tech Modern Language
   Correct Answer: a
   ```

## 🔧 Customization

### Styling
- Main styles in `CSS/style.css`
- Uses CSS animations for background gradients
- Custom button and card styles
- Responsive design with Bootstrap

### Adding Features
- All JavaScript logic is in `js/script.js`
- Questions are managed through localStorage
- Easy to extend with new functionality

## 🐛 Troubleshooting

### Common Issues
1. **Questions not appearing**: Ensure questions are added via admin panel
2. **Scores not saving**: Check browser localStorage is enabled
3. **Timer not working**: Verify JavaScript is enabled in browser

### Browser Compatibility
- Works in all modern browsers
- Requires localStorage support
- JavaScript must be enabled

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Report Bugs**: Create detailed issue reports
2. **Suggest Features**: Propose new functionality
3. **Code Improvements**: Submit pull requests
4. **Documentation**: Help improve this README

### Development Setup
1. Fork the repository
2. Make your changes
3. Test thoroughly in different browsers
4. Submit a pull request

## 📋 TODO List

- [ ] Add user registration system with proper authentication
- [ ] Implement question editing and deletion in admin panel
- [ ] Add question categories and difficulty levels
- [ ] Create comprehensive test result analytics
- [ ] Add export functionality for results
- [ ] Implement dark mode toggle
- [ ] Add question preview before saving

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with Bootstrap for responsive design
- Uses Google Fonts for typography
- Pure vanilla JavaScript for simplicity and performance

---

**Note**: This is a simple educational project demonstrating web development concepts. For production use, consider implementing proper backend authentication and database storage.