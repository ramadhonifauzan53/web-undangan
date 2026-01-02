# Wedding Invitation Website

A modern, responsive wedding invitation website built with React, TypeScript, and Tailwind CSS. Features a mobile-first design with elegant animations and comprehensive functionality.

## Features

### 🎨 Design & UI/UX

- **Minimalist & Elegant**: Clean design with navy and gold color scheme
- **Typography**: Serif fonts for headings, sans-serif for content
- **Animations**: Smooth fade and slide animations on scroll
- **Mobile-First**: Fully responsive design for all screen sizes

### 📱 Sections

- **Hero Section**: Names, wedding date, countdown timer
- **Couple Section**: Bride and groom profiles with social links
- **Story Section**: Timeline/narrative love story
- **Gallery Section**: Photo/video grid with modal preview
- **Event Section**: Ceremony details with calendar integration
- **Map Section**: Google Maps integration with directions
- **RSVP Section**: Form validation and submission
- **Wishes Section**: Guest messages with real-time updates
- **Footer**: Contact info and social sharing

### 🚀 Interactive Features

- **Countdown Timer**: Real-time countdown to wedding day
- **Background Music**: Auto-play with play/pause controls
- **Navigation**: Floating navbar for mobile, desktop navigation
- **Smooth Scrolling**: Seamless navigation between sections
- **Form Validation**: Client-side validation for RSVP and wishes
- **Social Sharing**: WhatsApp, Facebook, Twitter integration

### 🛠 Technical Stack

- **React 18** with TypeScript
- **CSS3** with custom animations
- **Font Awesome** for icons
- **Google Fonts** integration
- **Intersection Observer** for scroll animations

## Project Structure

```
wedding-invitation/
├── public/
│   ├── assets/
│   │   ├── images/     # Wedding photos and placeholders
│   │   ├── videos/     # Video content
│   │   └── music/      # Background music
│   └── index.html      # HTML template with SEO meta tags
├── src/
│   ├── components/     # React components
│   │   ├── HeroSection.tsx
│   │   ├── CoupleSection.tsx
│   │   ├── StorySection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── EventSection.tsx
│   │   ├── MapSection.tsx
│   │   ├── RSVPSection.tsx
│   │   ├── WishesSection.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── MusicPlayer.tsx
│   ├── hooks/          # Custom React hooks
│   │   ├── useCountdown.ts
│   │   ├── useIntersectionObserver.ts
│   │   └── useScrollSpy.ts
│   ├── utils/          # Utility functions
│   │   └── validation.ts
│   ├── data/           # Configuration data
│   │   └── data.ts
│   ├── styles/         # Global styles
│   │   └── globals.css
│   └── App.tsx         # Main application component
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd wedding-invitation
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the application.

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Customization

### Updating Wedding Details

Edit `src/data/data.ts` to customize:

- Couple information (names, parents, bios)
- Wedding date and venue details
- Gallery images and videos
- Contact information
- Theme colors and fonts

### Adding Assets

Place your assets in the `public/assets/` folder:

- **Images**: Wedding photos, couple portraits, gallery images
- **Videos**: Prewedding videos, ceremony footage
- **Music**: Background music for the invitation

### Styling

Global styles are defined in `src/styles/globals.css`. Component-specific styles are in their respective CSS files.

## Deployment

### Static Hosting

The build can be deployed to any static hosting service:

- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use the `gh-pages` branch
- **AWS S3**: Upload the `build` folder to an S3 bucket

### Environment Variables

Create a `.env` file in the root directory for environment-specific configurations:

```env
REACT_APP_API_URL=https://your-api.com
REACT_APP_GMAPS_API_KEY=your-google-maps-api-key
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

- **Lazy Loading**: Images and videos load as needed
- **Code Splitting**: Components load on demand
- **Optimized Assets**: Compressed images and videos
- **Caching**: Service worker for offline support (optional)

## Accessibility

- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Proper focus indicators
- **Semantic HTML**: Proper HTML5 structure

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please open an issue in the repository.

---

**Built with ❤️ for the happy couple**
