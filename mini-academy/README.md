# 🎓 Mini Academy - E-Learning Platform

A modern, full-featured e-learning platform prototype built with cutting-edge web technologies. This project demonstrates the power of AI-assisted development and showcases a complete learning management system with user authentication, progress tracking, and a beautiful, responsive interface.

### 💻 Local Development
To run the platform locally on your machine:

```bash
# Clone and setup
git clone <YOUR_GIT_URL>
cd mini-academy
npm install

# Start development server
npm run dev

# Open your browser to:
# http://localhost:5173 (or the URL shown in terminal)
```

**Local Preview URL**: `http://localhost:5173` (after running `npm run dev`)

### 📱 Demo Credentials
For testing the authentication system:
- **Email**: Use any valid email format (e.g., `demo@example.com`)
- **Password**: Use any password (e.g., `password123`)
- **Note**: This is a demo system - no real authentication required!

## 📖 Project Overview

Mini Academy is a comprehensive e-learning platform that allows learners to:
- 📚 Browse and enroll in courses
- 📈 Track learning progress with visual indicators
- ✅ Mark lessons as completed
- 🏆 Complete entire courses
- 👤 Create accounts and manage profiles
- 💾 Persistent progress tracking across sessions

## 🛠️ Development Journey

### Phase 1: Frontend Foundation with Lovable
The project began with [Lovable](https://lovable.dev), an AI-powered development platform that rapidly generated the initial frontend structure. Lovable provided:
- Modern React + TypeScript setup with Vite
- Beautiful UI components with shadcn/ui
- Responsive design with Tailwind CSS
- Basic routing and navigation with React Router
- Professional course cards and layouts
- Initial course data structure and types

### Phase 2: Feature Enhancement with Cursor
After establishing the frontend foundation with Lovable, we transitioned to [Cursor](https://cursor.sh) for advanced development and feature implementation. Using Cursor's AI-assisted coding capabilities, we added:
- **Persistent Progress Tracking**: Implemented localStorage-based state management with custom hooks
- **User Authentication System**: Complete login/signup system with React Context API
- **Enhanced User Experience**: User-specific progress tracking and profile management
- **Error Resolution**: Fixed TypeScript configuration issues and component prop conflicts
- **Code Optimization**: Improved component structure and performance
- **Documentation**: Comprehensive README and code documentation

## 🏗️ Architecture & Technologies

### Core Technologies
- **⚛️ React 18** - Modern component-based UI library
- **📘 TypeScript** - Type-safe JavaScript for better development experience
- **⚡ Vite** - Lightning-fast build tool and development server
- **🎨 Tailwind CSS** - Utility-first CSS framework for rapid styling
- **🧩 shadcn/ui** - Beautiful, accessible React components

### Key Libraries & Tools
- **🔄 React Router DOM** - Client-side routing
- **📊 TanStack Query** - Data fetching and state management
- **🎭 Radix UI** - Unstyled, accessible UI primitives
- **🎨 Lucide React** - Beautiful, customizable icons
- **🌙 next-themes** - Dark/light mode support
- **📱 React Hook Form** - Performant forms with validation

### Project Structure
```
mini-academy/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── LoginForm.tsx   # Authentication forms
│   │   └── ThemeToggle.tsx # Dark/light mode toggle
│   ├── contexts/           # React contexts
│   │   └── AuthContext.tsx # Authentication state management
│   ├── hooks/              # Custom React hooks
│   │   └── useCourseProgress.ts # Progress tracking logic
│   ├── pages/              # Application pages
│   │   ├── Index.tsx       # Home page
│   │   ├── Courses.tsx     # Course listing
│   │   ├── CourseDetail.tsx # Individual course view
│   │   └── Auth.tsx        # Login/signup page
│   ├── types/              # TypeScript type definitions
│   │   ├── course.ts       # Course and lesson types
│   │   └── user.ts         # User and auth types
│   └── data/               # Static data
│       └── courses.ts      # Sample course data
├── public/                 # Static assets
└── dist/                   # Production build
```

## 📊 Data Storage

### 💾 JavaScript Arrays & JSON Objects 
**✅ Assignment Compliance**: The platform uses JavaScript arrays and JSON objects for course data storage.

**Implementation Details:**
- **Course Data**: Stored in `src/data/courses.ts` as structured TypeScript arrays
- **Data Structure**: Each course is a JavaScript object with lessons as nested arrays
- **Assignment Compliant**: No database required - uses pure JavaScript/JSON approach
- **User Progress**: Persisted in browser localStorage for session continuity
- **Authentication**: Demo system using localStorage for user sessions
- **Lightweight**: Simple, fast, and perfectly suited for a prototype

**Example Data Structure:**
```typescript
export const coursesData: Course[] = [
  {
    id: 1,
    title: "Introduction to Web Development",
    description: "Learn the fundamentals...",
    instructor: "Sarah Johnson",
    duration: "8 weeks",
    lessons: [
      { id: 1, title: "HTML Basics", duration: "45 min", completed: false },
      { id: 2, title: "CSS Fundamentals", duration: "60 min", completed: false }
    ]
  }
]
```

## 🎯 Key Features

### 📚 Course Management
- **3 Sample Courses**: Web Development, React, and TypeScript
- **Lesson Structure**: Each course contains 4 structured lessons
- **Progress Visualization**: Real-time progress bars and completion indicators
- **Course Details**: Comprehensive course information with instructor details

### 👤 User Authentication
- **Demo Authentication**: Accepts any email/password for testing
- **User Profiles**: Name and email management
- **Session Persistence**: Login state maintained across browser sessions
- **Secure Context**: React Context API for state management

### 💾 Data Persistence
- **localStorage Integration**: All progress automatically saved to browser storage
- **Cross-Session Continuity**: Progress restored on page reload
- **User-Specific Data**: Individual progress tracking per user session
- **Real-time Updates**: Instant progress updates without page refresh
- **JavaScript Arrays**: Course data stored as structured arrays in `courses.ts`

### 🎨 User Experience
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Smooth Animations**: Hover effects and transitions throughout
- **Intuitive Navigation**: Clear course flow and easy progress tracking
- **Toast Notifications**: Success messages for completed courses

## 🚀 Getting Started

### 🎯 Quick Preview
**Want to see it in action immediately?**
- **Online Demo**: [Visit Live Demo](https://lovable.dev/projects/5923ca42-c815-4d55-a162-734c31d0c81a) 🌐
- **Local Preview**: Follow the setup below and visit `http://localhost:8080` 💻

### Prerequisites
- Node.js 18+ ([Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- npm or yarn package manager

### Installation & Setup

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd mini-academy

# Install dependencies
npm install

# Start the development server
npm run dev

# Open http://localhost:8080 in your browser
```

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔧 Configuration

### Environment Setup
The project uses Vite's built-in environment handling. No additional environment files are required for basic functionality.

### TypeScript Configuration
- **Strict Mode**: Disabled for rapid prototyping
- **Path Mapping**: `@/*` maps to `./src/*` for clean imports
- **Modern Target**: ES2020 for optimal browser compatibility

### Styling
- **Tailwind CSS**: Configured with custom color palette
- **CSS Variables**: Dynamic theming support
- **Responsive Breakpoints**: Mobile-first design approach

## 🌟 Development Highlights

### AI-Assisted Development Workflow
This project showcases the power of a dual AI-assisted development approach:
1. **Lovable Platform**: Generated the initial frontend structure and UI components
2. **Cursor IDE**: Enhanced development experience with AI-powered code completion and suggestions
3. **Collaborative AI**: Leveraged both platforms for different aspects of development
4. **Rapid Iteration**: AI-assisted debugging, optimization, and feature implementation
5. **Best of Both Worlds**: Combined Lovable's rapid prototyping with Cursor's advanced coding capabilities

### Modern React Patterns
- **Functional Components**: Hooks-based architecture
- **Context API**: Global state management
- **Custom Hooks**: Reusable logic encapsulation
- **TypeScript Integration**: Full type safety

### Performance Optimizations
- **Code Splitting**: Automatic route-based splitting
- **Tree Shaking**: Unused code elimination
- **Hot Module Replacement**: Instant development feedback
- **Optimized Builds**: Production-ready bundles

## 🎨 Design Philosophy

### User-Centered Design
- **Intuitive Navigation**: Clear information hierarchy
- **Visual Feedback**: Progress indicators and completion states
- **Accessibility**: Keyboard navigation and screen reader support
- **Mobile-First**: Responsive design for all devices

### Visual Design
- **Modern Aesthetics**: Clean, professional interface
- **Consistent Spacing**: Harmonious layout system
- **Color Psychology**: Engaging but not distracting
- **Typography**: Readable and hierarchical

## 🔮 Future Enhancements

### Planned Features
- **Video Integration**: Embed lesson videos and content
- **Quiz System**: Interactive assessments and tests
- **Certificate Generation**: Course completion certificates
- **Social Features**: User reviews and ratings
- **Admin Panel**: Course management interface
- **Enhanced Analytics**: Detailed progress tracking

### Technical Improvements
- **Content Management**: Easy course and lesson editing
- **Advanced Authentication**: OAuth and social login
- **Testing**: Comprehensive test coverage
- **Performance**: Code splitting and optimization
- **Accessibility**: Enhanced screen reader support

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Maintain responsive design principles
- Write meaningful commit messages
- Test on multiple devices and browsers

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Lovable Team** - For the incredible AI-powered frontend prototyping platform
- **Cursor Team** - For the advanced AI-assisted IDE that enhanced our development workflow
- **shadcn/ui Community** - For the beautiful, accessible component library
- **Vite Team** - For the lightning-fast build tool and development experience
- **React Community** - For the amazing ecosystem and continuous innovation

## 📞 Support

If you encounter any issues or have questions:

1. **Check the Issues**: Look for existing solutions
2. **Create an Issue**: Report bugs or request features
3. **Join Discussions**: Share ideas and get help
4. **Read Documentation**: Comprehensive guides available

---

**Built with ❤️ using dual AI-assisted development**

*This project demonstrates the future of web development - where multiple AI tools (Lovable + Cursor) work together with human creativity to rapidly build and enhance amazing user experiences.*