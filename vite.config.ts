import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates route-specific static HTML entrypoints for /projects (unique
      // SEO tags, canonical, JSON-LD, noscript content) and /admin (+ /admin/login)
      // with strict noindex directives so non-JS crawlers and preview bots read
      // the right metadata on Vercel and static hosts.
      {
        name: 'generate-route-seo-html',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) {
            return;
          }

          const baseHtml = fs.readFileSync(indexPath, 'utf8');

          const projectsTitle = 'Projects — DEXORA STUDIO Web, 3D &amp; E-commerce Work';
          const projectsDescription =
            'Explore DEXORA STUDIO projects across custom web design, 3D websites, UI/UX, branding, and e-commerce storefronts built for ambitious brands.';
          const projectsUrl = 'https://www.dexorastudio.xyz/projects';
          const projectsJsonLd = JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': `${projectsUrl}#webpage`,
                url: projectsUrl,
                name: 'Projects — DEXORA STUDIO',
                description: projectsDescription,
                inLanguage: 'en',
                isPartOf: { '@id': 'https://www.dexorastudio.xyz/#website' },
                about: { '@id': 'https://www.dexorastudio.xyz/#organization' },
                mainEntity: {
                  '@type': 'ItemList',
                  itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Devox — Creative Studio 3D WebGL' },
                    { '@type': 'ListItem', position: 2, name: 'Aurel — Luxury Goods Storefront' },
                    { '@type': 'ListItem', position: 3, name: 'Derofy — Digital Agency Interactive 3D' },
                    { '@type': 'ListItem', position: 4, name: 'Shalom Dental — Healthcare Website' },
                    { '@type': 'ListItem', position: 5, name: 'SoCal Crash Law — Legal Landing Experience' },
                    { '@type': 'ListItem', position: 6, name: 'Fleet Fitout — Commercial Vehicles E-commerce' },
                    { '@type': 'ListItem', position: 7, name: 'Pro Site Plans — Architecture Service Platform' },
                    { '@type': 'ListItem', position: 8, name: 'Keentel Engineering — Power Infrastructure Website' },
                    { '@type': 'ListItem', position: 9, name: 'Cedar Street Training — Fitness Website' },
                    { '@type': 'ListItem', position: 10, name: 'M&H Crafting — Artisan Gifts Storefront' },
                  ],
                },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://www.dexorastudio.xyz/',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Projects',
                    item: projectsUrl,
                  },
                ],
              },
            ],
          });

          const projectsNoscript = `<noscript>
      <main style="max-width:760px;margin:0 auto;padding:40px 24px;font-family:system-ui,sans-serif;line-height:1.6;color:#08080a;">
        <h1>Projects — DEXORA STUDIO</h1>
        <p>${projectsDescription}</p>
        <ul>
          <li>Devox — Creative Studio, 3D WebGL</li>
          <li>Aurel — Luxury Goods, Storefront</li>
          <li>Derofy — Digital Agency, Interactive 3D</li>
          <li>Shalom Dental — Healthcare, New York City</li>
          <li>SoCal Crash Law — Legal, Southern California</li>
          <li>Fleet Fitout — Commercial Vehicles, Sydney</li>
          <li>Pro Site Plans — Architecture, USA Permits</li>
          <li>Keentel Engineering — Power Infrastructure, USA</li>
          <li>Cedar Street Training — Fitness, Philadelphia</li>
          <li>M&amp;H Crafting — Artisan Gifts, Karachi</li>
        </ul>
        <p><a href="/">Back to Home</a> · <a href="mailto:hello@dexorastudio.xyz">hello@dexorastudio.xyz</a> · <a href="tel:+923111076063">+92 311 1076063</a></p>
      </main>
    </noscript>`;

          const projectsHtml = baseHtml
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${projectsTitle}</title>`)
            .replace(
              /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
              `<meta name="description" content="${projectsDescription}" />`,
            )
            .replace(
              /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:title" content="${projectsTitle}" />`,
            )
            .replace(
              /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:description" content="${projectsDescription}" />`,
            )
            .replace(
              /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:url" content="${projectsUrl}" />`,
            )
            .replace(
              /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
              `<meta name="twitter:title" content="${projectsTitle}" />`,
            )
            .replace(
              /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
              `<meta name="twitter:description" content="${projectsDescription}" />`,
            )
            .replace(
              /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
              `<link rel="canonical" href="${projectsUrl}" />`,
            )
            .replace(
              /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
              `<script type="application/ld+json">${projectsJsonLd}</script>`,
            )
            .replace(/<noscript>[\s\S]*?<\/noscript>/, projectsNoscript);

          const projectsDir = path.join(distDir, 'projects');
          fs.mkdirSync(projectsDir, {recursive: true});
          fs.writeFileSync(path.join(projectsDir, 'index.html'), projectsHtml, 'utf8');

          const aboutTitle = 'About — DEXORA STUDIO &amp; Founder Ayan Khan';
          const aboutDescription =
            'Meet Ayan Khan, founder of DEXORA STUDIO, a creative digital agency crafting websites, 3D web experiences, UI/UX, branding, e-commerce, and AI automation.';
          const aboutUrl = 'https://www.dexorastudio.xyz/about';
          const aboutJsonLd = JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'AboutPage',
                '@id': `${aboutUrl}#webpage`,
                url: aboutUrl,
                name: 'About — DEXORA STUDIO & Founder Ayan Khan',
                description: aboutDescription,
                inLanguage: 'en',
                isPartOf: { '@id': 'https://www.dexorastudio.xyz/#website' },
                about: { '@id': 'https://www.dexorastudio.xyz/#organization' },
                mainEntity: { '@id': 'https://www.dexorastudio.xyz/#founder' },
              },
              {
                '@type': 'Organization',
                '@id': 'https://www.dexorastudio.xyz/#organization',
                name: 'DEXORA STUDIO',
                url: 'https://www.dexorastudio.xyz',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.dexorastudio.xyz/organization-logo-512x512.png',
                  width: 512,
                  height: 512,
                },
                email: 'hello@dexorastudio.xyz',
                telephone: '+923111076063',
                address: {
                  '@type': 'PostalAddress',
                  addressCountry: 'PK',
                },
                founder: {
                  '@id': 'https://www.dexorastudio.xyz/#founder',
                },
                sameAs: ['https://www.instagram.com/studiodexora/'],
              },
              {
                '@type': 'Person',
                '@id': 'https://www.dexorastudio.xyz/#founder',
                name: 'Ayan Khan',
                jobTitle: 'Founder',
                url: aboutUrl,
                worksFor: { '@id': 'https://www.dexorastudio.xyz/#organization' },
                sameAs: [
                  'https://www.instagram.com/xo.ayno/',
                  'https://www.linkedin.com/in/ayan-khan-374ab6451/',
                ],
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://www.dexorastudio.xyz/',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'About',
                    item: aboutUrl,
                  },
                ],
              },
            ],
          });

          const aboutNoscript = `<noscript>
      <main style="max-width:760px;margin:0 auto;padding:40px 24px;font-family:system-ui,sans-serif;line-height:1.6;color:#08080a;">
        <h1>About DEXORA STUDIO</h1>
        <p>${aboutDescription}</p>
        <h2>Founder: Ayan Khan</h2>
        <p>Ayan Khan is the founder of DEXORA STUDIO. Connect with him on <a href="https://www.instagram.com/xo.ayno/">Instagram (@xo.ayno)</a> or <a href="https://www.linkedin.com/in/ayan-khan-374ab6451/">LinkedIn</a>.</p>
        <h2>Official Agency Links</h2>
        <p>Agency Instagram: <a href="https://www.instagram.com/studiodexora/">@studiodexora</a> · Email: <a href="mailto:hello@dexorastudio.xyz">hello@dexorastudio.xyz</a> · Phone &amp; WhatsApp: <a href="tel:+923111076063">+92 311 1076063</a></p>
        <h2>Services</h2>
        <ul>
          <li>Web Design &amp; Development</li>
          <li>3D Website Design</li>
          <li>UI/UX Design</li>
          <li>Branding &amp; Logo Design</li>
          <li>E-commerce Development</li>
          <li>Graphic Design</li>
          <li>Social Media Marketing</li>
          <li>UGC Ads</li>
          <li>SEO</li>
          <li>Motion Graphics</li>
          <li>AI Automation</li>
        </ul>
        <p><a href="/">Home</a> · <a href="/projects">Selected Projects</a></p>
      </main>
    </noscript>`;

          const aboutHtml = baseHtml
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${aboutTitle}</title>`)
            .replace(
              /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
              `<meta name="description" content="${aboutDescription}" />`,
            )
            .replace(
              /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:title" content="${aboutTitle}" />`,
            )
            .replace(
              /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:description" content="${aboutDescription}" />`,
            )
            .replace(
              /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:url" content="${aboutUrl}" />`,
            )
            .replace(
              /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
              `<meta name="twitter:title" content="${aboutTitle}" />`,
            )
            .replace(
              /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
              `<meta name="twitter:description" content="${aboutDescription}" />`,
            )
            .replace(
              /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
              `<link rel="canonical" href="${aboutUrl}" />`,
            )
            .replace(
              /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
              `<script type="application/ld+json">${aboutJsonLd}</script>`,
            )
            .replace(/<noscript>[\s\S]*?<\/noscript>/, aboutNoscript);

          const aboutDir = path.join(distDir, 'about');
          fs.mkdirSync(aboutDir, {recursive: true});
          fs.writeFileSync(path.join(aboutDir, 'index.html'), aboutHtml, 'utf8');

          const makeAdminHtml = (pageTitle: string) =>
            baseHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${pageTitle}</title>`)
              .replace(
                /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
                `<meta name="robots" content="noindex, nofollow, noarchive" />\n    <meta name="googlebot" content="noindex, nofollow, noarchive" />`,
              )
              .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>\s*/, '')
              .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
              .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '');

          const adminDir = path.join(distDir, 'admin');
          const adminLoginDir = path.join(adminDir, 'login');
          fs.mkdirSync(adminLoginDir, {recursive: true});
          fs.writeFileSync(
            path.join(adminDir, 'index.html'),
            makeAdminHtml('Admin Dashboard | DEXORA STUDIO'),
            'utf8',
          );
          fs.writeFileSync(
            path.join(adminLoginDir, 'index.html'),
            makeAdminHtml('Admin Sign In | DEXORA STUDIO'),
            'utf8',
          );
        },
      },
    ],
    css: {
      postcss: {
        plugins: [],
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
