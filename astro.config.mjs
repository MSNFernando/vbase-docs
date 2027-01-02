// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

// https://astro.build/config
export default defineConfig({
	site: 'https://vbase.docs.onecomet.co.nz',
	integrations: [
		starlight({
			title: 'vBase docs',
			description: 'Use vBase, the ONECOMET cloud platform, or install and run it on your own servers.',
			logo: { src: './src/assets/onecomet-logo.png', alt: 'ONECOMET', replacesTitle: false },
			favicon: '/favicon.png',
			customCss: ['./src/styles/theme.css'],
			components: {
				Header: './src/components/Header.astro',
				Hero: './src/components/Hero.astro',
				Footer: './src/components/Footer.astro',
				MobileMenuFooter: './src/components/MobileMenuFooter.astro',
			},
			social: [{ icon: 'github', label: 'vBase releases', href: 'https://github.com/MSNFernando/vbase-releases' }],
			editLink: { baseUrl: 'https://github.com/MSNFernando/vbase-docs/edit/main/' },
			lastUpdated: true,
			plugins: [starlightLlmsTxt({ projectName: 'vBase', description: 'vBase is a cloud platform (VMs, VPCs, firewalls, storage, managed PostgreSQL). Use it in a tenancy, or run it on your own servers.' })],
			sidebar: [
				{ label: 'Use vBase', items: [
					{ label: 'Get started', items: [
						{ slug: 'get-started/overview' },
						{ slug: 'get-started/sign-in' },
						{ slug: 'get-started/quickstart' },
					] },
					{ label: 'Compute', items: [
						{ slug: 'guides/virtual-machines' },
						{ slug: 'guides/ssh-keys' },
						{ slug: 'guides/resize-a-vm' },
						{ slug: 'guides/updates' },
						{ slug: 'use/secrets' },
					] },
					{ label: 'Networking', items: [
						{ slug: 'use/vpcs-and-subnets' },
						{ slug: 'use/firewalls' },
						{ slug: 'use/public-access' },
						{ slug: 'guides/tailscale' },
					] },
					{ label: 'Websites', items: [
						{ slug: 'guides/web-publishing' },
						{ slug: 'use/static-websites' },
						{ slug: 'guides/forms' },
					] },
					{ label: 'Storage and data', items: [
						{ slug: 'guides/volumes' },
						{ slug: 'guides/object-storage' },
						{ slug: 'use/databases' },
						{ slug: 'guides/backups' },
						{ slug: 'use/file-sharing' },
					] },
					{ label: 'Team and tools', items: [
						{ slug: 'guides/people' },
						{ slug: 'guides/activity' },
						{ slug: 'guides/moving-an-app' },
						{ slug: 'guides/ai-agents' },
						{ slug: 'use/test-mail-server' },
					] },
					{ label: 'API', items: [
						{ slug: 'api/overview' },
						{ slug: 'use/api-tokens' },
						{ slug: 'api/examples' },
						{ slug: 'api/tools' },
					] },
					{ slug: 'errors' },
					{ slug: 'not-available' },
				] },
				{ label: 'vBase at home', collapsed: true, items: [
					{ slug: 'home/overview' },
					{ slug: 'home/set-up' },
					{ slug: 'home/turn-on' },
					{ slug: 'home/apps' },
					{ slug: 'home/shared-folders' },
					{ slug: 'home/backups' },
				] },
				{ label: 'Run vBase on your own servers', collapsed: true, items: [
					{ label: 'Install', items: [
						{ slug: 'start/what-is-vbase' },
						{ slug: 'start/requirements' },
						{ slug: 'start/write-the-stick' },
						{ slug: 'start/first-boot' },
						{ slug: 'start/sign-in' },
					] },
					{ label: 'Plan your network', items: [{ autogenerate: { directory: 'network' } }] },
					{ label: 'Run the platform', items: [{ autogenerate: { directory: 'operate' } }] },
					{ label: 'Troubleshooting', items: [{ autogenerate: { directory: 'troubleshooting' } }] },
					{ label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
				] },
			],
		}),
	],
});
