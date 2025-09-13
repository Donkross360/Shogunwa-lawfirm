# Shogunwa Law Firm Website

A modern, responsive website for Shogunwa Law Firm built with React, TypeScript, and Tailwind CSS.

## 🏛️ About

This website showcases the professional services and expertise of Shogunwa Law Firm, providing clients with information about practice areas, team members, locations, and contact details.

## ✨ Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with Tailwind CSS
- **TypeScript**: Type-safe development with full TypeScript support
- **Component-Based**: Modular React components for easy maintenance
- **Fast Performance**: Built with Vite for optimal loading speeds
- **SEO Ready**: Semantic HTML structure for better search engine visibility

## 🛠️ Tech Stack

- **Frontend**: React 18.3.1
- **Language**: TypeScript 5.5.3
- **Styling**: Tailwind CSS 3.4.1
- **Build Tool**: Vite 5.4.2
- **Icons**: Lucide React
- **Database**: Supabase (for future integrations)

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── About.tsx       # About section
│   ├── Contact.tsx     # Contact form and info
│   ├── Footer.tsx      # Site footer
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero/banner section
│   ├── Locations.tsx   # Office locations
│   ├── PracticeAreas.tsx # Legal practice areas
│   └── Team.tsx        # Team members
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone git@github.com:Donkross360/Shogunwa-lawfirm.git
cd Shogunwa-lawfirm
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🎨 Customization

### Styling
The project uses Tailwind CSS for styling. You can customize the design by:
- Modifying the Tailwind configuration in `tailwind.config.js`
- Updating component styles in individual `.tsx` files
- Adding custom CSS in `src/index.css`

### Content
Update the website content by editing the respective component files:
- `Hero.tsx` - Main banner content
- `About.tsx` - Firm information
- `PracticeAreas.tsx` - Legal services
- `Team.tsx` - Attorney profiles
- `Locations.tsx` - Office locations
- `Contact.tsx` - Contact information

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory for environment-specific configurations:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### TypeScript
TypeScript configuration is handled through:
- `tsconfig.json` - Main TypeScript configuration
- `tsconfig.app.json` - Application-specific settings
- `tsconfig.node.json` - Node.js specific settings

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

### Deployment Options
- **Vercel**: Connect your GitHub repository for automatic deployments
- **Netlify**: Drag and drop the `dist/` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions for automated deployment
- **Traditional Hosting**: Upload the `dist/` folder to your web server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -m 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is private and proprietary to Shogunwa Law Firm.

## 📞 Contact

For questions about this website or legal services, please contact:

**Shogunwa Law Firm**
- Email: [Contact information in Contact component]
- Phone: [Contact information in Contact component]
- Website: [Your domain]

---

Built with ❤️ for Shogunwa Law Firm
