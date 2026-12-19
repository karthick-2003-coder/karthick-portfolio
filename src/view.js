
import { profile as p } from './data.js';
import { experienceDates } from './experience-dates.js';

export function Portfolio(h) {

    // ==========================================
    // REUSABLE ELEMENT FUNCTION
    // ==========================================

    const el = (tag, props, ...children) =>
        h(
            tag,
            props,
            ...children.flat(Infinity).filter(
                x => x !== null &&
                     x !== false &&
                     x !== undefined
            )
        );


    // ==========================================
    // BASIC ICONS
    // ==========================================

    const icon = (name) =>
        el(
            'span',
            {
                className: 'symbol',
                'aria-hidden': 'true'
            },
            ({
                arrow: '↗',
                down: '↓',
                github: '⌘',
                linkedin: 'in',
                mail: '✉',
                menu: '☰',
                sun: '☼',
                code: '</>',
                pin: '◎'
            })[name] || name
        );


    // ==========================================
    // SOCIAL MEDIA SVG ICONS
    // ==========================================

    const socialIcon = (label) => {

        const paths = {

            'Send an email':
                'M3 5h18v14H3z M3 6l9 7 9-7',

            'Email':
                'M3 5h18v14H3z M3 6l9 7 9-7',

            'LinkedIn':
                'M2 3h20v18H2z M6 10v7 M6 7v.1 M10 17v-7 M10 13c0-4 7-4 7 0v4',

            'Instagram':
                'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M17.5 6.5h.01',

            'GitHub':
                'M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.94.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75z'

        };

        if (!paths[label]) {
            return null;
        }

        return el(
            'svg',
            {
                className:
                    'social-icon' +
                    (label === 'GitHub'
                        ? ' social-icon-filled'
                        : ''),

                viewBox: '0 0 24 24',
                'aria-hidden': 'true',
                focusable: 'false'
            },

            el('path', {
                d: paths[label]
            })
        );
    };


    // ==========================================
    // REUSABLE LINK FUNCTION
    // ==========================================

    const link = (label, url, cls = 'text-link') => {

        if (!url) {
            return null;
        }

        return el(
            'a',
            {
                href: url,
                className: cls,

                ...(url.startsWith('https:')
                    ? {
                        target: '_blank',
                        rel: 'noopener noreferrer'
                    }
                    : {})
            },

            socialIcon(label),
            label,
            icon('arrow')
        );
    };


    // ==========================================
    // INSTAGRAM LINK
    // ==========================================

    const instagram = (cls = 'text-link') => {

        if (
            p.instagram &&
            /^https:\/\/(?:www\.)?instagram\.com\/[^/]+/i
                .test(p.instagram)
        ) {
            return link(
                'Instagram',
                p.instagram,
                cls
            );
        }

        return el(
            'span',
            {
                className: cls + ' social-pending',
                title: 'Instagram profile URL pending',
                'aria-disabled': 'true'
            },

            socialIcon('Instagram'),
            'Instagram',
            icon('arrow')
        );
    };


    // ==========================================
    // REUSABLE TECHNOLOGY TAG
    // ==========================================

    const tag = (text) =>
        el(
            'span',
            {
                className: 'tag',
                key: text
            },
            text
        );


    // ==========================================
    // REUSABLE SECTION HEADING
    // ==========================================

    const sectionHead = (title, sub) =>
        el(
            'div',
            { className: 'section-head' },

            el(
                'div',
                { className: 'section-label' },
                sub
            ),

            el('h2', null, title)
        );


    // ==========================================
    // NAVIGATION BAR
    // ==========================================

    const nav = el(
        'header',
        { className: 'topbar' },

        // Portfolio logo

        el(
            'a',
            {
                href: '#home',
                className: 'brand',
                'aria-label': 'Karthick home'
            },

            el(
                'span',
                { className: 'brand-brace' },
                '{'
            ),

            ' ' + p.initials + ' ',

            el(
                'span',
                { className: 'brand-brace' },
                '}'
            )
        ),

        // Navigation links

        el(
            'nav',
            {
                'aria-label': 'Main navigation',
                id: 'navigation'
            },

            [
                'Home',
                'About',
                'Skills',
                'Projects',
                'Education',
                'Resume',
                'Contact'
            ].map(n =>
                el(
                    'a',
                    {
                        href: '#' + n.toLowerCase(),
                        key: n
                    },
                    n
                )
            )
        ),

        // Theme toggle and mobile menu

        el(
            'div',
            { className: 'nav-actions' },

            el(
                'button',
                {
                    className: 'icon-button',
                    id: 'theme-toggle',
                    type: 'button',
                    'aria-label': 'Toggle light theme',
                    title: 'Toggle theme'
                },

                icon('sun')
            ),

            el(
                'button',
                {
                    className: 'icon-button mobile-menu',
                    id: 'menu-toggle',
                    type: 'button',
                    'aria-controls': 'navigation',
                    'aria-expanded': 'false',
                    'aria-label': 'Open navigation'
                },

                icon('menu')
            )
        )
    );


    // ==========================================
    // PROFILE IMAGE SECTION
    // ==========================================

    const portrait = el(
        'div',
        { className: 'portrait-wrap' },

        p.photo
            ? el(
                'img',
                {
                    className: 'portrait-img',
                    src: p.photo,
                    alt: 'Portrait of ' + p.name
                }
            )

            : el(
                'div',
                {
                    className: 'portrait-placeholder',
                    role: 'img',
                    'aria-label': 'Profile image placeholder'
                },

                el(
                    'div',
                    { className: 'portrait-grid' }
                ),

                el(
                    'div',
                    { className: 'portrait-monogram' },
                    p.initials
                ),

                el(
                    'span',
                    { className: 'portrait-label' },
                    'PROFILE IMAGE PLACEHOLDER'
                )
            ),

        el(
            'div',
            { className: 'portrait-bottom' },

            el('span', null, p.name),

            el(
                'span',
                null,
                icon('pin'),
                ' ',
                p.location
            )
        )
    );


    // ==========================================
    // HOME / HERO SECTION
    // ==========================================

    const hero = el(
        'section',
        {
            id: 'home',
            className: 'hero'
        },

        el(
            'div',
            { className: 'hero-copy' },

            el(
                'div',
                { className: 'eyebrow' },

                el(
                    'span',
                    { className: 'status-dot' }
                ),

                p.job,
                ' · ',
                p.company
            ),

            el(
                'h1',
                null,

                p.headline.split('\n')[0],

                p.headline.includes('\n')
                    ? el('br')
                    : null,

                p.headline.includes('\n')
                    ? el(
                        'span',
                        null,
                        p.headline.split('\n')
                            .slice(1)
                            .join(' ')
                    )
                    : null
            ),

            el(
                'p',
                { className: 'hero-intro' },
                p.intro
            ),

            // Hero buttons

            el(
                'div',
                { className: 'hero-actions' },

                el(
                    'a',
                    {
                        className: 'button primary',
                        href: '#projects'
                    },

                    'Explore my work',
                    icon('arrow')
                ),

                el(
                    'a',
                    {
                        className: 'button secondary',
                        href: '#resume'
                    },

                    'View resume',
                    icon('down')
                )
            ),

            // Home social media links

            el(
                'div',
                { className: 'socials' },

                link('GitHub', p.github),

                link('LinkedIn', p.linkedin),

                link(
                    'Email',
                    p.email
                        ? 'mailto:' + p.email
                        : '#contact'
                ),

                instagram()
            )
        ),

        portrait
    );


    // ==========================================
    // MOVING TECHNOLOGY STRIP
    // ==========================================

    const tools = [
        'Java',
        'Spring Boot',
        'React',
        'Oracle SQL',
        'MySQL',
        'JavaScript',
        'HTML',
        'CSS',
        'GitHub'
    ];

    const stripGroup = (duplicate) =>
        el(
            'div',
            {
                className: 'strip-group',
                key: String(duplicate),

                ...(duplicate
                    ? { 'aria-hidden': 'true' }
                    : {})
            },

            tools.map((s, i) =>
                el(
                    'span',
                    {
                        className: 'strip-item',
                        key: s
                    },

                    el(
                        'span',
                        {
                            className: 'tech-mark',
                            'aria-hidden': 'true'
                        },

                        [
                            '{ }',
                            '◈',
                            '◎',
                            '▱',
                            '▤',
                            'JS',
                            '<>',
                            '#',
                            '⌘'
                        ][i]
                    ),

                    s
                )
            )
        );

    const strip = el(
        'div',
        { className: 'tech-strip' },

        el(
            'span',
            { className: 'section-label' },
            'MY TOOLKIT'
        ),

        el(
            'div',
            { className: 'strip-viewport' },

            el(
                'div',
                {
                    className: 'strip-track',
                    id: 'tech-track'
                },

                stripGroup(false),
                stripGroup(true)
            )
        ),

        el(
            'button',
            {
                type: 'button',
                id: 'motion-toggle',
                className: 'icon-button motion-toggle',
                'aria-label': 'Pause technology animation',
                'aria-pressed': 'false'
            },

            'Ⅱ'
        )
    );


    // ==========================================
    // ABOUT AND EXPERIENCE SECTION
    // ==========================================

    const about = el(
        'section',
        {
            id: 'about',
            className: 'section'
        },

        sectionHead(
            'A little about me.',
            'ABOUT ME'
        ),

        el(
            'div',
            { className: 'about-grid' },

            el(
                'div',
                null,

                el(
                    'p',
                    { className: 'lead' },
                    p.about
                )
            ),

            el(
                'div',
                { className: 'experience' },

                el(
                    'span',
                    { className: 'section-label' },
                    'EXPERIENCE'
                ),

                p.experience.map(e =>
                    el(
                        'article',
                        {
                            className: 'timeline-item',
                            key: e.company
                        },

                        el(
                            'div',
                            { className: 'timeline-dot' }
                        ),

                        el(
                            'div',
                            null,

                            el(
                                'div',
                                { className: 'timeline-top' },

                                el('h3', null, e.role),

                                el(
                                    'span',
                                    { className: 'period' },

                                    e.endDate === 'Present'
                                        ? 'CURRENT ROLE'
                                        : 'INTERNSHIP'
                                )
                            ),

                            el(
                                'p',
                                { className: 'company' },
                                e.company
                            ),

                            el(
                                'div',
                                { className: 'experience-meta' },

                                el(
                                    'span',
                                    {
                                        className:
                                            'experience-dates'
                                    },
                                    experienceDates(e).range
                                ),

                                el(
                                    'span',
                                    {
                                        className:
                                            'experience-duration'
                                    },
                                    experienceDates(e).duration
                                )
                            ),

                            e.description
                                ? el(
                                    'p',
                                    { className: 'muted' },
                                    e.description
                                )
                                : null
                        )
                    )
                )
            )
        )
    );


    // ==========================================
    // TECHNOLOGY LOGOS
    // ==========================================

    const skillArtwork = {

        Java: ['java.svg', 'JV'],

        'Spring Boot': ['spring.svg', 'SB'],

        'REST APIs': ['rest.svg', '{ }'],

        React: ['react.svg', 'RE'],

        JavaScript: ['javascript.svg', 'JS'],

        HTML: ['html5.svg', 'HTML'],

        CSS: ['css3.svg', 'CSS'],

        'Oracle SQL': ['oracle.svg', 'SQL'],

        MySQL: ['mysql.svg', 'MY'],

        Git: ['git.svg', 'GIT'],

        GitHub: ['github.svg', 'GH']
    };

    const skillCount = p.skills.reduce(
        (n, g) => n + g.items.length,
        0
    );

    const skillLogo = (name) => {

        const [path, fallback] =
            skillArtwork[name] ||
            [null, name.slice(0, 2)];

        return el(
            'div',
            {
                className:
                    'skill-logo' +
                    (name === 'GitHub'
                        ? ' github-logo'
                        : ''),

                'aria-hidden': 'true'
            },

            el(
                'span',
                { className: 'logo-fallback' },
                fallback
            ),

            path
                ? el(
                    'img',
                    {
                        className: 'brand-logo',
                        src: './images/skills/' + path,
                        alt: '',
                        decoding: 'async'
                    }
                )
                : null
        );
    };


    // ==========================================
    // TECHNICAL SKILLS SECTION
    // ==========================================

    const skills = el(
        'section',
        {
            id: 'skills',
            className: 'section'
        },

        sectionHead(
            'My technical toolkit.',
            'TECHNICAL SKILLS'
        ),

        el(
            'p',
            { className: 'toolkit-intro' },

            'Explore the technologies I use to build software, from backend to frontend.'
        ),

        // Category filters

        el(
            'div',
            { className: 'toolkit-toolbar' },

            el(
                'div',
                {
                    className: 'skill-filters',
                    role: 'group',
                    'aria-label': 'Filter technologies'
                },

                [
                    'All',
                    ...p.skills.map(g => g.label)
                ].map((label, i) =>
                    el(
                        'button',
                        {
                            key: label,
                            type: 'button',

                            className:
                                'skill-filter' +
                                (i === 0 ? ' selected' : ''),

                            'data-filter': label,

                            'aria-pressed':
                                i === 0 ? 'true' : 'false',

                            'aria-controls': 'skill-grid'
                        },

                        label
                    )
                )
            ),

            el(
                'span',
                {
                    id: 'skill-count',
                    className: 'skill-count',
                    role: 'status',
                    'aria-live': 'polite'
                },

                skillCount,
                ' technologies'
            )
        ),

        // Technology cards

        el(
            'div',
            {
                className: 'toolkit-grid',
                id: 'skill-grid'
            },

            p.skills.flatMap(g =>
                g.items.map(name =>
                    el(
                        'article',
                        {
                            className: 'technology-card',
                            key: name,
                            'data-category': g.label,
                            'data-tech': name
                        },

                        skillLogo(name),

                        el('h3', null, name),

                        el(
                            'span',
                            {
                                className:
                                    'technology-category'
                            },
                            g.label
                        )
                    )
                )
            )
        )
    );


    // ==========================================
    // PROJECT CONCEPT IMAGE
    // ==========================================

    const projectArt = () =>
        el(
            'div',
            {
                className: 'project-art',
                'aria-label':
                    'Conceptual illustration of the QKD key exchange',
                role: 'img'
            },

            el(
                'div',
                { className: 'art-top' },

                el('span', null, '●  ●  ●'),

                el('span', null, 'BB84 / SIMULATION')
            ),

            el(
                'div',
                { className: 'art-flow' },

                el(
                    'div',
                    { className: 'node' },

                    el('span', null, 'A'),

                    el('small', null, 'ALICE')
                ),

                el(
                    'div',
                    { className: 'exchange' },

                    el('span', null, '0 1 1 0 1'),

                    el(
                        'div',
                        { className: 'exchange-line' },
                        '→'
                    ),

                    el('span', null, 'SHARED KEY')
                ),

                el(
                    'div',
                    { className: 'node' },

                    el('span', null, 'B'),

                    el('small', null, 'BOB')
                )
            ),

            el(
                'div',
                { className: 'art-bottom' },

                'ENCRYPT / EXCHANGE / DECRYPT',

                el('span', null, 'CONCEPT VISUAL')
            )
        );


    // ==========================================
    // PROJECTS SECTION
    // ==========================================

    const projects = el(
        'section',
        {
            id: 'projects',
            className: 'section'
        },

        sectionHead(
            'Selected work.',
            'PROJECTS'
        ),

        el(
            'div',
            { className: 'project-list' },

            p.projects.map(pr =>
                el(
                    'article',
                    {
                        className: 'project-card',
                        key: pr.name
                    },

                    // Project image

                    pr.image
                        ? el(
                            'img',
                            {
                                className: 'project-img',
                                src: pr.image,

                                alt:
                                    pr.name +
                                    ' project screenshot',

                                loading: 'lazy'
                            }
                        )
                        : projectArt(),

                    // Project details

                    el(
                        'div',
                        { className: 'project-copy' },

                        el(
                            'div',
                            { className: 'section-label' },
                            pr.category
                        ),

                        el('h3', null, pr.name),

                        el('p', null, pr.description),

                        el(
                            'div',
                            { className: 'tags' },
                            pr.stack.map(tag)
                        ),

                        pr.note
                            ? el(
                                'p',
                                { className: 'project-note' },
                                pr.note
                            )
                            : null,

                        // Project buttons

                        el(
                            'div',
                            { className: 'project-links' },

                            link(
                                'Source code',
                                pr.github,
                                'button secondary'
                            ),

                            pr.demo &&
                            /^https?:\/\//i.test(pr.demo)

                                ? el(
                                    'a',
                                    {
                                        href: pr.demo,

                                        className:
                                            'button primary live-demo',

                                        target: '_blank',

                                        rel:
                                            'noopener noreferrer'
                                    },

                                    'Live Demo',
                                    icon('arrow')
                                )

                                : el(
                                    'button',
                                    {
                                        type: 'button',
                                        disabled: true,

                                        className:
                                            'button primary live-demo',

                                        title:
                                            'Live demo URL not configured yet',

                                        'aria-label':
                                            'Live Demo — not available yet'
                                    },

                                    'Live Demo',
                                    icon('arrow')
                                )
                        ),

                        !pr.demo ||
                        !/^https?:\/\//i.test(pr.demo)

                            ? el(
                                'p',
                                { className: 'demo-status' },

                                'Live demo link pending.'
                            )

                            : null
                    )
                )
            )
        ),

        // More GitHub projects

        el(
            'div',
            { className: 'more-work' },

            el(
                'span',
                null,
                'Explore my repositories and experiments.'
            ),

            link(
                'All GitHub repositories',
                p.github + '?tab=repositories'
            )
        )
    );


    // ==========================================
    // EDUCATION SECTION
    // ==========================================

    const education = el(
        'section',
        {
            id: 'education',
            className: 'section'
        },

        sectionHead(
            'Education.',
            'EDUCATION'
        ),

        el(
            'div',
            { className: 'academic-timeline' },

            p.education.map((e, i) =>
                el(
                    'article',
                    {
                        className: 'timeline-item',
                        key: e.degree
                    },

                    el(
                        'div',
                        {
                            className: 'timeline-dot',
                            'aria-hidden': 'true'
                        }
                    ),

                    el(
                        'div',
                        null,

                        el(
                            'div',
                            { className: 'timeline-top' },

                            el('h3', null, e.degree),

                            el(
                                'span',
                                { className: 'period' },

                                [
                                    'COLLEGE',
                                    'HSC / 12TH',
                                    'SSLC / 10TH'
                                ][i] || 'EDUCATION'
                            )
                        ),

                        el(
                            'p',
                            { className: 'company' },

                            e.school ||
                            'Institution name to be added'
                        ),

                        el(
                            'div',
                            { className: 'experience-meta' },

                            e.year
                                ? el(
                                    'span',
                                    {
                                        className:
                                            'experience-dates'
                                    },
                                    e.year
                                )
                                : null,

                            el(
                                'span',
                                {
                                    className:
                                        'experience-duration'
                                },

                                e.score ||
                                (i === 0
                                    ? 'CGPA pending'
                                    : 'Percentage pending')
                            )
                        )
                    )
                )
            )
        )
    );


    // ==========================================
    // CERTIFICATIONS SECTION
    // ==========================================

    const credentials = el(
        'section',
        {
            id: 'credentials',
            className: 'section'
        },

        sectionHead(
            'Learning & credentials.',
            'CERTIFICATIONS'
        ),

        el(
            'div',
            { className: 'credential-list' },

            p.certifications.map(c =>
                el(
                    'article',
                    {
                        className: 'credential',
                        key: c.name
                    },

                    el(
                        'div',
                        {
                            className: 'credential-icon',
                            'aria-hidden': 'true'
                        },
                        '✳'
                    ),

                    el(
                        'div',
                        null,

                        el('h3', null, c.name),

                        el(
                            'p',
                            null,

                            c.issuer ||
                            'Completed certification'
                        )
                    ),

                    // Certificate button

                    c.url &&
                    /^https?:\/\//i.test(c.url)

                        ? el(
                            'a',
                            {
                                className:
                                    'button secondary certificate-link',

                                href: c.url,

                                target: '_blank',

                                rel: 'noopener noreferrer'
                            },

                            'View certificate',
                            icon('arrow')
                        )

                        : el(
                            'div',
                            { className: 'certificate-action' },

                            el(
                                'button',
                                {
                                    type: 'button',

                                    className:
                                        'button secondary certificate-link',

                                    disabled: true,

                                    title:
                                        'Certificate URL not configured yet'
                                },

                                'View certificate',
                                icon('arrow')
                            ),

                            el(
                                'span',
                                {
                                    className:
                                        'certificate-pending'
                                },

                                'Certificate link pending'
                            )
                        )
                )
            )
        )
    );


    // ==========================================
    // RESUME SECTION
    // ==========================================

    const resume = el(
        'section',
        {
            id: 'resume',
            className: 'section'
        },

        sectionHead(
            'My resume.',
            'RESUME'
        ),

        el(
            'article',
            { className: 'resume-card' },

            el(
                'div',
                {
                    className: 'resume-icon',
                    'aria-hidden': 'true'
                },

                'CV'
            ),

            el(
                'div',
                { className: 'resume-info' },

                el(
                    'h3',
                    null,
                    p.name,
                    ' — Resume'
                ),

                el(
                    'p',
                    { className: 'muted' },

                    p.role,
                    ' · PDF'
                ),

                !p.resume
                    ? el(
                        'p',
                        { className: 'muted' },

                        'Resume will be available after the PDF is added.'
                    )
                    : null
            ),

            el(
                'div',
                { className: 'resume-actions' },

                // View resume

                p.resume

                    ? el(
                        'a',
                        {
                            className: 'button secondary',
                            href: p.resume,
                            target: '_blank',
                            rel: 'noopener noreferrer'
                        },

                        'View PDF',
                        icon('arrow')
                    )

                    : el(
                        'button',
                        {
                            className: 'button secondary',
                            type: 'button',
                            disabled: true
                        },

                        'View PDF'
                    ),

                // Download resume

                p.resume

                    ? el(
                        'a',
                        {
                            className:
                                'button primary resume-download',

                            href: p.resume,

                            download:
                                'Karthick-P-Resume.pdf'
                        },

                        'Download resume',

                        el(
                            'span',
                            {
                                className: 'download-icon',
                                'aria-hidden': 'true'
                            },
                            '↓'
                        )
                    )

                    : el(
                        'button',
                        {
                            className:
                                'button primary resume-download',

                            type: 'button',

                            disabled: true,

                            title:
                                'Resume PDF not added yet — hover to preview animation'
                        },

                        'Download resume',

                        el(
                            'span',
                            {
                                className: 'download-icon',
                                'aria-hidden': 'true'
                            },
                            '↓'
                        )
                    )
            )
        )
    );


    // ==========================================
    // CONTACT SECTION
    // ==========================================

    const contact = el(
        'section',
        {
            id: 'contact',
            className: 'section contact-section'
        },

        el(
            'div',
            { className: 'section-label' },
            'CONTACT'
        ),

        el(
            'h2',
            null,

            'Let’s build something',

            el('br'),

            el('span', null, 'meaningful.')
        ),

        el(
            'p',
            null,

            'Have a project, opportunity or idea to discuss? Connect with me.'
        ),

        // Social media contact buttons

        el(
            'div',
            { className: 'contact-actions' },

            p.email

                ? link(
                    'Send an email',
                    'mailto:' + p.email,
                    'button primary'
                )

                : el(
                    'a',
                    {
                        href: '#contact-form',
                        className: 'button primary'
                    },

                    socialIcon('Email'),
                    'Email me',
                    icon('arrow')
                ),

            link(
                'LinkedIn',
                p.linkedin,
                'button secondary'
            ),

            link(
                'GitHub',
                p.github,
                'button secondary'
            ),

            instagram('button secondary')
        ),

        // Email address

        el(
            'p',
            { className: 'contact-email' },

            el(
                'a',
                {
                    href: 'mailto:' + p.email,
                    className: 'text-link'
                },

                p.email
            )
        ),

        // Contact form

        el(
            'form',
            {
                id: 'contact-form',
                className: 'contact-form',
                'data-email': p.email
            },

            el(
                'h3',
                null,
                'Send a message'
            ),

            el(
                'p',
                { className: 'muted' },

                'Opens your email application with a prepared message.'
            ),

            el(
                'div',
                { className: 'form-grid' },

                // Name field

                el(
                    'label',
                    null,

                    'Your name',

                    el(
                        'input',
                        {
                            name: 'name',
                            type: 'text',
                            required: true,
                            autoComplete: 'name',
                            placeholder: 'Full name'
                        }
                    )
                ),

                // Email field

                el(
                    'label',
                    null,

                    'Your email',

                    el(
                        'input',
                        {
                            name: 'email',
                            type: 'email',
                            required: true,
                            autoComplete: 'email',
                            placeholder: 'you@example.com'
                        }
                    )
                )
            ),

            // Subject field

            el(
                'label',
                null,

                'Subject',

                el(
                    'input',
                    {
                        name: 'subject',
                        type: 'text',
                        required: true,

                        placeholder:
                            'Job opportunity or project'
                    }
                )
            ),

            // Message field

            el(
                'label',
                null,

                'Message',

                el(
                    'textarea',
                    {
                        name: 'message',
                        rows: 5,
                        required: true,

                        placeholder:
                            'Tell me about your opportunity…'
                    }
                )
            ),

            // Email submit button

            el(
                'button',
                {
                    className: 'button primary',
                    type: 'submit',
                    disabled: !p.email
                },

                'Open in email',
                icon('arrow')
            )
        )
    );


    // ==========================================
    // COMPLETE WEBSITE STRUCTURE
    // ==========================================

    return el(
        'div',
        { className: 'site' },

        // Accessibility

        el(
            'a',
            {
                className: 'skip-link',
                href: '#main'
            },

            'Skip to content'
        ),

        // Navigation bar

        nav,

        // Main website sections

        el(
            'main',
            {
                id: 'main',
                className: 'container'
            },

            hero,
            strip,
            about,
            skills,
            projects,
            education,
            credentials,
            resume,
            contact
        ),

        // Footer

        el(
            'footer',
            { className: 'footer container' },

            el(
                'span',
                null,

                '© ',
                new Date().getFullYear(),
                ' ',
                p.name
            ),

            el(
                'span',
                null,

                'Designed with intention. Built with React.'
            ),

            el(
                'a',
                {
                    href: '#home',
                    className: 'text-link'
                },

                'Back to top ↑'
            )
        )
    );
}
