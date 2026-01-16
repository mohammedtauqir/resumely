// About page 
import React from "react";

const socialSvg = {
	whatsapp: (
		<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M20.52 3.48A11.91 11.91 0 0 0 12.02.5C6.03.5 1.07 5.45 1.07 11.44c0 2.02.53 3.92 1.53 5.61L.5 23.5l6.82-1.78a11.9 11.9 0 0 0 4.7.95c6 0 10.96-4.95 10.96-10.94 0-3-1.17-5.78-3.46-7.55z" fill="#25D366"/>
			<path d="M17.1 14.1c-.3-.15-1.8-.9-2.05-1-.26-.1-.45-.15-.65.15-.2.3-.8 1-.98 1.2-.18.2-.36.24-.67.08-.3-.15-1.28-.47-2.43-1.48-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2 0-.38-.02-.53-.02-.15-.65-1.56-.9-2.14-.24-.56-.5-.48-.66-.49-.17-.01-.36-.01-.55-.01-.2 0-.53.07-.81.37-.27.3-1.03 1-1.03 2.45 0 1.45 1.05 2.85 1.2 3.05.15.2 2.07 3.3 5.02 4.63 2.95 1.33 2.95.89 3.48.83.53-.06 1.72-.7 1.97-1.36.25-.66.25-1.22.18-1.36-.07-.14-.26-.2-.55-.35z" fill="#fff"/>
		</svg>
	),
	reddit: (
		<svg viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
			<circle cx="12" cy="12" r="10" fill="#FF4500" />
			<path d="M16 10.5c0 .83-.67 1.5-1.5 1.5S13 11.33 13 10.5 13.67 9 14.5 9 16 9.67 16 10.5zM9 10.5C9 11.33 8.33 12 7.5 12S6 11.33 6 10.5 6.67 9 7.5 9 9 9.67 9 10.5z" fill="#fff"/>
		</svg>
	),
	telegram: (
		<svg viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
			<circle cx="12" cy="12" r="10" fill="#2AABEE" />
			<path d="M7.8 12.9l8-4.1c.6-.3 1.1.2.8.8l-3.2 6.2c-.3.6-1 .7-1.4.2l-2-2-1.6 1.5c-.4.4-1 .1-1.1-.5l-.5-3c-.1-.6.4-1.1 1-1z" fill="#fff"/>
		</svg>
	),
	discord: (
		<svg viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
			<circle cx="12" cy="12" r="10" fill="#5865F2" />
			<path d="M9.5 10.8c-.5 0-.9.5-.9 1.1s.4 1.1.9 1.1c.5 0 .9-.5.9-1.1s-.4-1.1-.9-1.1zm5 0c-.5 0-.9.5-.9 1.1s.4 1.1.9 1.1c.5 0 .9-.5.9-1.1s-.4-1.1-.9-1.1z" fill="#fff"/>
		</svg>
	)
};
import { X, ExternalLink } from 'lucide-react';
const AboutStub: React.FC = () => null;
const About: React.FC = () => {
	const shareUrl = 'https://mohammedtauqir.github.io/resumely';
	const message = 'Try RESUMELY — build a job-winning resume in minutes.';

	const handleShare = (platform: string) => {
		const encodedUrl = encodeURIComponent(shareUrl);
		const encodedMessage = encodeURIComponent(message);
		const encodedMessageWithUrl = encodeURIComponent(`${message} ${shareUrl}`);

		if ((navigator as any).share) {
			// Use native share when available
			try {
				(navigator as any).share({ title: 'RESUMELY', text: message, url: shareUrl });
				return;
			} catch (e) {
				// fall through to platform links
			}
		}

		switch (platform) {
			case 'whatsapp':
				// WhatsApp expects the message text — include URL here
				window.open(`https://api.whatsapp.com/send?text=${encodedMessageWithUrl}`, '_blank');
				break;
			case 'telegram':
				// Telegram supports separate url and text; avoid embedding URL twice
				window.open(`https://t.me/share/url?url=${encodedUrl}&text=${encodedMessage}`, '_blank');
				break;
			case 'reddit':
				// Reddit expects url and title separately; keep URL in url param only
				window.open(`https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedMessage}`, '_blank');
				break;
			case 'discord':
				// Discord; copy to clDiscord
				// For Discord, copy a message that includes the URL
				navigator.clipboard?.writeText(`${message} ${shareUrl}`).then(() => {
					window.open('https://discord.com/channels/@me', '_blank');
					alert('Message copied to clipboard. Paste it in Discord to share.');
				}).catch(() => {
					window.open('https://discord.com/channels/@me', '_blank');
				});
				break;
			default:
				break;
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-b from-surface/80 to-surface">
			<div className="container mx-auto px-4 py-12 max-w-3xl">
				<div>
					<div className="flex items-start justify-between">
						<h2 className="text-2xl font-bold text-foreground font-poppins flex items-center gap-2">
							Hello — I’m Mohammed Tauqir
							<a href="https://mohammedtauqir.github.io" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sky-600 hover:text-sky-700">
								<ExternalLink className="w-4 h-4" />
							</a>
						</h2>
					</div>

					<div className="mt-4">

						<p className="mt-4 text-base text-foreground leading-relaxed">
							RESUMELY is a privacy-first, browser-based resume builder that runs entirely on your device — no server uploads. It provides a set of professionally designed templates, a live preview, customization controls for colors and font size, and the ability to export your resume as a print-ready PDF.
						</p>

						<p className="mt-3 text-base text-foreground leading-relaxed">
							I created this project to give users a fast, local way to craft resumes while keeping their data private.
						</p>

						<p className="mt-4 text-base text-foreground leading-relaxed">
							I would love to have your experiences, suggestions, or bug reports — please email me at{' '}
							<a href="mailto:smdtauqir2005@gmail.com" className="text-indigo-600 font-semibold">smdtauqir2005@gmail.com</a>.
						</p>

						<div className="mt-6 pt-4 text-center text-sm text-muted-foreground">Share RESUMELY</div>

						<div className="mt-4 flex items-center justify-center gap-3">
							<button aria-label="Share on WhatsApp" onClick={() => handleShare('whatsapp')} className="w-12 h-12 rounded-full overflow-hidden">
								<img src={`${import.meta.env.BASE_URL}social/whatsapp.svg`} alt="WhatsApp" className="w-full h-full object-cover" />
							</button>

							<button aria-label="Share on Reddit" onClick={() => handleShare('reddit')} className="w-12 h-12 rounded-full overflow-hidden">
								<img src={`${import.meta.env.BASE_URL}social/reddit.svg`} alt="Reddit" className="w-full h-full object-cover" />
							</button>

							<button aria-label="Share on Telegram" onClick={() => handleShare('telegram')} className="w-12 h-12 rounded-full overflow-hidden">
								<img src={`${import.meta.env.BASE_URL}social/telegram.svg`} alt="Telegram" className="w-full h-full object-cover" />
							</button>

							<button aria-label="Share on Discord" onClick={() => handleShare('discord')} className="w-12 h-12 rounded-full overflow-hidden">
								<img src={`${import.meta.env.BASE_URL}social/discord.svg`} alt="Discord" className="w-full h-full object-cover" />
							</button>
						</div>

						{/* Done button removed per request */}
					</div>
				</div>
			</div>
		</div>
	);
};

export default About;