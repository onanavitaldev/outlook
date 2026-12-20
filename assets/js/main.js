const { createApp, ref, computed, onMounted, onUnmounted, nextTick } = Vue;

createApp({
    setup() {
        const showDock = ref(false);
        const activeSection = ref('top');
        const envelopeOpen = ref(false);
        const previewTab = ref('focus');
        const selectedMail = ref(null);
        const motionVideo = ref(null);
        const videoPlaying = ref(false);
        let observer = null;

        const nav = [
            { label: 'Focus', href: '#focus' },
            { label: 'Motion', href: '#motion' },
            { label: 'Impact', href: '#impact' },
            { label: 'Matrix', href: '#matrix' },
            { label: 'Specs', href: '#specs' }
        ];

        const allPreviewMails = [
            { id: 1, tab: 'focus', initial: 'C', color: '#16A34A', sender: 'Cloudflare', date: 'Mon 12/14', subject: 'Updates to our Terms and...', excerpt: 'Updates to our Terms and Privacy Policy.' },
            { id: 2, tab: 'focus', initial: 'C', color: '#9333EA', sender: 'Chariow', date: 'Mon 12/14', subject: 'Weekly Store Report', excerpt: 'Your week in summary. Performance overview.' },
            { id: 3, tab: 'focus', initial: 'C', color: '#9333EA', sender: 'Chariow', date: 'Sun 12/13', subject: "It's payday!", excerpt: 'Your earnings are available in your wallet.' },
            { id: 4, tab: 'other', initial: 'N', color: '#0F6CBD', sender: 'Dev Newsletter', date: 'Sat 12/12', subject: 'Front-End & GSAP Weekly', excerpt: 'Latest MotionPath and ScrollTrigger patterns.' }
        ];

        const previewMails = computed(() =>
            allPreviewMails.filter(m => m.tab === previewTab.value)
        );

        const impactStats = [
            { value: '42 min', label: 'Saved every day', detail: 'Average time reclaimed via Focused Inbox triage.' },
            { value: '3.4×', label: 'Faster scheduling', detail: 'From email thread to confirmed calendar slot.' },
            { value: '99.9%', label: 'Threats blocked', detail: 'Real-time phishing and attachment protection.' }
        ];

        const impactStories = [
            {
                metric: '−55% inbox noise',
                quote: 'Switching to Focused Inbox completely removed the morning clutter. I only see client approvals and build updates first.',
                name: 'Maya Chen',
                role: 'Product Director · Northline',
                photo: 'assets/images/img (1).jpg',
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80'
            },
            {
                metric: '4 hrs saved / week',
                quote: 'Having OneDrive attachments, calendar invites, and automated billing rules in one clean view keeps our studio shipping fast.',
                name: 'David Okafor',
                role: 'Engineering Lead · Horizon Labs',
                photo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80'
            },
            {
                metric: 'Zero missed follow-ups',
                quote: 'The 48-hour reminder rule turned our sales inbox into a reliable pipeline without needing another bloated CRM tab.',
                name: 'Claire Moreau',
                role: 'Operations · Atelier V',
                photo: 'assets/images/img (1).jpeg',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&q=80'
            }
        ];

        const compatibility = [
            { name: 'Microsoft 365 & Exchange', detail: 'Real-time sync · Mail, Calendar, Contacts', status: 'Native' },
            { name: 'Gmail / Google Workspace', detail: 'Secure OAuth 2.0 & label mapping', status: 'Synced' },
            { name: 'iCloud & Yahoo Mail', detail: 'Instant multi-device setup', status: 'Supported' },
            { name: 'OneDrive & Google Drive', detail: 'Cloud attachments without inbox bloat', status: 'Built-in' }
        ];

        const rules = [
            { trigger: 'If sender = Billing / Payout', action: 'Move to Finance + mark as Focused' },
            { trigger: 'If subject contains "Newsletter"', action: 'Route to Other silently' },
            { trigger: 'If PDF attachment detected', action: 'Scan and archive in Projects folder' },
            { trigger: 'If no reply within 48h', action: 'Schedule an automatic follow-up reminder' }
        ];

        const specs = [
            { label: 'Smart triage', value: 'Automatic Focused Inbox (Focused / Other)' },
            { label: 'Supported accounts', value: 'Microsoft 365, Exchange, Gmail, iCloud, Yahoo, IMAP' },
            { label: 'Built-in calendar', value: 'Day/week/agenda views with availability sharing' },
            { label: 'Security & privacy', value: 'Encryption, anti-phishing detection, and biometric lock' },
            { label: 'Storage & attachments', value: 'Native OneDrive, Google Drive, and Dropbox integration' }
        ];

        function animateEnvelope(open) {
            if (!window.gsap) return;
            window.gsap.to('.gsap-top-flap', {
                rotateX: open ? -168 : 0,
                duration: 0.6,
                ease: 'power3.inOut'
            });
            window.gsap.to('.gsap-env-card', {
                y: open ? -48 : 0,
                duration: 0.6,
                delay: open ? 0.08 : 0,
                ease: 'power3.out'
            });
        }

        function toggleEnvelope() {
            envelopeOpen.value = !envelopeOpen.value;
            animateEnvelope(envelopeOpen.value);
            nextTick(() => {
                if (window.lucide) window.lucide.createIcons();
            });
        }

        function hoverEnvelope(isHover) {
            if (envelopeOpen.value) return;
            animateEnvelope(isHover);
        }

        function playMotionVideo() {
            videoPlaying.value = true;
            if (motionVideo.value) {
                motionVideo.value.play().catch(() => {});
            }
        }

        function handleScroll() {
            showDock.value = window.scrollY > 340;
        }

        onMounted(async () => {
            await nextTick();
            if (window.lucide) window.lucide.createIcons();

            if (window.gsap) {
                if (window.ScrollTrigger && window.MotionPathPlugin) {
                    window.gsap.registerPlugin(window.ScrollTrigger, window.MotionPathPlugin);
                }

                const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
                tl.from('.gsap-hero', { y: 20, opacity: 0, duration: 0.65, stagger: 0.08, clearProps: 'transform' })
                    .from('.env-stage', { y: 36, opacity: 0, duration: 0.75, clearProps: 'transform' }, '-=0.35')
                    .from('.gsap-float-badge', { y: 12, opacity: 0, duration: 0.45, stagger: 0.1, clearProps: 'transform' }, '-=0.3');

                window.gsap.to('.gsap-float-badge', {
                    y: -6,
                    duration: 2.4,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                    stagger: 0.35
                });

                // Animated SVG illustrations
                window.gsap.to('.anim-inbox-bar', {
                    scaleX: 0.68,
                    transformOrigin: 'left center',
                    duration: 1.8,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });
                window.gsap.to('.anim-shield-pulse', {
                    scale: 1.08,
                    duration: 1.6,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });
                window.gsap.to('.anim-cal-slot', {
                    opacity: 0.45,
                    duration: 1.2,
                    repeat: -1,
                    yoyo: true,
                    stagger: 0.3,
                    ease: 'sine.inOut'
                });
                window.gsap.to('.anim-shield-float', {
                    y: -4,
                    duration: 2.1,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });

                if (window.MotionPathPlugin) {
                    window.gsap.to('#mailPacket', {
                        duration: 4.5,
                        repeat: -1,
                        ease: 'power1.inOut',
                        motionPath: {
                            path: '#mailRoute',
                            align: '#mailRoute',
                            autoRotate: true,
                            alignOrigin: [0.5, 0.5]
                        }
                    });
                }

                if (window.ScrollTrigger) {
                    const panels = window.gsap.utils.toArray('.pinned-panel');
                    panels.forEach((panel, i) => {
                        if (i < panels.length - 1) {
                            window.ScrollTrigger.create({
                                trigger: panel,
                                start: () => panel.offsetHeight < window.innerHeight ? 'top top' : 'bottom bottom',
                                pin: true,
                                pinSpacing: false
                            });
                        }
                    });
                }
            }

            window.addEventListener('scroll', handleScroll, { passive: true });
            handleScroll();

            const sections = document.querySelectorAll('section[id]');
            if ('IntersectionObserver' in window) {
                observer = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) activeSection.value = entry.target.id;
                    });
                }, { rootMargin: '-35% 0px -50% 0px' });
                sections.forEach(s => observer.observe(s));
            }
        });

        onUnmounted(() => {
            window.removeEventListener('scroll', handleScroll);
            if (observer) observer.disconnect();
        });

        return {
            nav,
            previewTab,
            previewMails,
            selectedMail,
            impactStats,
            impactStories,
            compatibility,
            rules,
            specs,
            envelopeOpen,
            toggleEnvelope,
            hoverEnvelope,
            motionVideo,
            videoPlaying,
            playMotionVideo,
            showDock,
            activeSection
        };
    }
}).mount('#app');