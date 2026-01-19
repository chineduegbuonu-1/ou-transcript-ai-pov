# Frontend - Angular + Tailwind CSS

This is the frontend application for the OU Transcript AI POV project, built with Angular 21 and Tailwind CSS v4.

## 🎯 Features

- **OU Design System**: Complete component library following University of Oklahoma brand guidelines
- **File Upload**: Drag-and-drop transcript upload with progress tracking
- **Results Display**: Interactive display of extracted transcript data
- **Export Options**: Export data as JSON or CSV
- **Responsive Design**: Mobile-first, fully responsive UI
- **Subtle Animations**: Smooth transitions and fade-in effects

## 🚀 Tech Stack

- **Angular v21.1.0** - Latest version with standalone components
- **Tailwind CSS v4.1.18** - Modern utility-first CSS framework
- **TypeScript 5.9.2** - Type-safe development
- **Vitest** - Fast unit testing

## 📦 Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm start
```

The application will be available at `http://localhost:4200/`

## 🏗️ Build

Build the application for production:

```bash
npm run build
```

## 🧪 Testing

Run unit tests:

```bash
npm test
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── atoms/          # Core UI components (Button, Input, Card, Badge, Avatar)
│   │   │   ├── molecules/      # Composite components (FileUpload, Breadcrumbs)
│   │   │   └── organisms/      # Complex components (PageContainer)
│   │   ├── pages/              # Route components (Upload, Results, DesignSystem)
│   │   ├── services/           # API and business logic (TranscriptService)
│   │   ├── app.ts              # Root component with navigation
│   │   ├── app.html            # App template
│   │   ├── app.css             # App styles
│   │   ├── app.config.ts       # App configuration
│   │   └── app.routes.ts       # Route configuration
│   ├── index.html              # Main HTML file
│   ├── main.ts                 # Application entry point
│   └── styles.css              # Global styles (Tailwind imports)
├── public/                     # Static assets
├── tailwind.config.js          # Tailwind + OU brand configuration
├── angular.json                # Angular CLI configuration
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript configuration
├── DESIGN_SYSTEM.md            # Complete design system documentation
└── README.md                   # This file
```

## 🎨 Component Library

### Atoms (Core Components)
- **Button**: Primary, secondary, outline, ghost, link variants with loading states
- **Input**: Text inputs with labels, validation, and error messages
- **Card**: Elevated, outlined, interactive cards with header/body/footer
- **Badge**: Status indicators with multiple color variants
- **Avatar**: User avatars with images and initials

### Molecules (Composite Components)
- **FileUpload**: Drag-and-drop file upload with progress tracking
- **Breadcrumbs**: Navigation breadcrumb trail

### Organisms (Complex Components)
- **PageContainer**: Responsive page layout with max-width constraints

### Pages
- **Upload Page**: Transcript upload interface with progress tracking
- **Results Page**: Display extracted data with export options
- **Design System Page**: Complete component library showcase

## 🎨 Design System

The application strictly follows the University of Oklahoma brand guidelines:

- **Primary Color**: Oklahoma Crimson (#841617)
- **Typography**: Inter (body), Inter Tight (display)
- **Accessibility**: WCAG 2.0 AA compliant
- **Spacing**: 4px base unit system
- **Animations**: Smooth, subtle transitions

View the complete design system at `/design-system` route or see [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## 🔌 API Integration

The frontend communicates with the backend API at `http://localhost:8000`:

- **POST /upload**: Upload and process transcript files

See [src/app/services/transcript.service.ts](src/app/services/transcript.service.ts) for the API service implementation.

## 🎨 Tailwind CSS v4

This project uses Tailwind CSS v4 with custom OU theme configuration:

- Custom colors matching OU brand guidelines
- Custom typography using Inter and Inter Tight fonts
- Responsive design tokens
- All Tailwind utilities available

## 📝 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run watch` - Build in watch mode
- `npm test` - Run tests
- `npm run ng` - Run Angular CLI commands

## 🔗 Useful Links

- [Angular Documentation](https://angular.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Angular CLI](https://angular.dev/tools/cli)

## 🤝 Contributing

This is part of the OU Transcript AI POV monorepo. See the main README for contribution guidelines.
