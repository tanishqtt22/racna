# Rotaract Club of Nashik Airport Website

A modern, professional website for the Rotaract Club of Nashik Airport built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Professional white and green theme
- 📱 Fully responsive design
- ⚡ Fast loading with Next.js 14
- 🎮 Interactive Rotaract learning quiz game
- 🤖 AI-powered chatbot for visitor assistance
- 📧 Contact form with backend storage
- 🎨 Smooth animations with Framer Motion
- 🎯 SEO optimized
- 🚀 Deployed on Vercel with GitHub integration

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel
- **Version Control**: Git

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/rotaract-nashik-airport.git
   cd rotaract-nashik-airport
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Deploy automatically with every push

### Manual Deployment

```bash
npm run build
npm start
```

## Contact Form Data

Contact form submissions are stored in:
- JSON format: `data/contact-submissions.json`
- CSV format: `data/contact-submissions.csv`

To view submissions, visit: `/api/contact?key=admin123`

## Directory Structure

```
rotaract-nashik-airport/
├── app/
│   ├── about/
│   ├── api/
│   ├── contact/
│   ├── game/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Chatbot.tsx
│   ├── Footer.tsx
│   └── Header.tsx
├── data/
│   └── contact-submissions.json
├── public/
│   └── images/
├── next.config.js
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## Features Overview

### Home Page
- Hero section with club introduction
- Statistics showcase
- Feature highlights
- Upcoming events
- Call-to-action sections

### About Page
- Club history and mission
- Rotaract information
- Benefits of joining
- Interactive timeline

### Contact Page
- Contact form with validation
- Contact information
- Social media links
- Map integration ready

### Game Zone
- Interactive Rotaract quiz
- 10 multiple-choice questions
- Timer functionality
- Educational explanations
- Score tracking

### Chatbot
- AI-powered assistance
- Rotaract-specific responses
- Quick reply buttons
- Typing indicators

## Customization

### Colors
The theme uses a green and white color scheme defined in `tailwind.config.js`:
- Primary: Green shades (50-900)
- Secondary: Gray shades (50-900)

### Content Updates
- Update club information in respective page components
- Add images to the `public/images/` directory
- Modify contact information in `components/Footer.tsx`

### Adding New Sections
1. Create new page in `app/[section-name]/page.tsx`
2. Update navigation in `components/Header.tsx`
3. Add routing as needed

## API Endpoints

### Contact Form
- **POST** `/api/contact` - Submit contact form
- **GET** `/api/contact?key=admin123` - View submissions (admin)

## Environment Variables

Create a `.env.local` file:
```
ADMIN_KEY=admin123
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a Pull Request

## Support

For support, email contact@rotaractnashikairport.org or create an issue in the repository.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.