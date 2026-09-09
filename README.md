# IQQRA AI – Enterprise Intelligence for Facility Management

![IQQRA AI](public/brand/aXtrLabs_whiteFG.png)

IQQRA AI is a state-of-the-art enterprise marketing site and intelligence platform built to bridge the gap between complex facility operations and actionable intelligence. Built on top of the SmartFM ecosystem, IQQRA brings conversational analytics, asset intelligence, and voice interaction to facility management.

## 🌟 Core Features

- **ASK AI**: Conversational intelligence interface allowing users to "Ask your operations" directly and get verified, deterministic answers backed by SmartFM data.
- **Asset Lens**: Deep-dive analytics and visual intelligence for facility assets, allowing predictive maintenance and real-time operational views.
- **Nano AI**: Edge-based intelligence designed for rapid, on-site interactions.
- **Enterprise Trust**: Built with a focus on data governance, deterministic analytics (not model approximation), and strict SLA compliance.
- **SmartFM Foundation**: Native integration with the SmartFM ecosystem, understanding domains like Facilities, Assets, Maintenance, SLA, Contracts, Workforce, and Workflows.

## 🛠️ Technology Stack

This application is built using modern, bleeding-edge web technologies designed for performance, maintainability, and enterprise-grade aesthetics:

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Architecture**: Monolithic Next.js with modular feature-based component architecture.

## 📁 Project Structure

The project follows a scalable Next.js App Router structure:

```text
iqqra-ai-site/
├── app/                  # Next.js App Router (pages, layout, globals.css)
├── components/           # React Components
│   ├── ask-ai/           # ASK AI feature components
│   ├── asset-lens/       # Asset Lens feature components
│   ├── hero/             # Landing page hero components
│   ├── intelligence/     # Intelligence visualization components
│   ├── layout/           # Global layout (Navbar, Footer)
│   ├── nano-ai/          # Nano AI feature components
│   ├── platform/         # SmartFM platform integration components
│   ├── trust/            # Enterprise Trust & Security components
│   ├── ui/               # Reusable primitive UI components (Buttons, etc.)
│   └── use-cases/        # Industry use case components
├── content/              # Static content, navigation schemas, and copy
├── lib/                  # Utility functions and constants
└── public/               # Static assets (images, brands, icons)
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.17.0
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:aXtr1o1/IqqraAI-Site.git
   cd IqqraAI-Site
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

To start the production server:

```bash
npm run start
```

## 🌐 Deployment (PM2 / Nginx)

This project is configured to run behind an Nginx reverse proxy using PM2 as the process manager.

If deploying to a custom path (e.g. `/iqqra`), ensure you configure the environment variables correctly:

```bash
# .env.production
NEXT_PUBLIC_BASE_PATH="/iqqra"
PORT=3001
```

Start the application using PM2:
```bash
pm2 start npm --name "IqqraAI" -- run start
```

## ©️ License
© 2026 IQQRA AI. All rights reserved. Powered by SmartFM & Nanosoft.
