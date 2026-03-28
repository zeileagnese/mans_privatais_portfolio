const { useState, useEffect } = React;

const cvData = {
    en: {
        nav: {
            about: "About", experience: "Experience", education: "Education", contact: "Contact Me"
        },
        hero: {
            role: "E-Commerce, Digital Marketing & AI Innovation",
            location: "Riga, Latvia"
        },
        about: {
            title: "Summary",
            p1: "At Latvijas Mobilais Telefons e-commerce division, my focus is on harnessing growth marketing strategies and enhancing customer experience to foster both B2C and B2B market segments. The past year has been dedicated to spearheading transformative e-commerce initiatives, integrating financial literacy and analytical skills to understand market dynamics and customer needs.",
            p2: "Previously, as head of Direct-To-Consumer operations at Samsung Electronics Baltics, I led a team in optimizing user experience and driving acquisition plans, which have been instrumental in meeting high growth objectives. This role honed my capacity to develop and manage comprehensive digital marketing strategies, a testament to my commitment to achieving sustained e-commerce success."
        },
        experience: {
            title: "Experience",
            jobs: [
                {
                    company: "Latvijas Mobilais Telefons SIA",
                    date: "June 2023 - Present",
                    role: "Head of Ecommerce",
                    desc: "Empowering growth across B2C and B2B sectors through the strategic implementation of e-commerce initiatives."
                },
                {
                    company: "Samsung Electronics Baltics",
                    date: "5 years 2 months",
                    role: "Head of Direct-To-Consumer (DTC) Operations",
                    desc: "Planning, developing, implementing, and managing DTC strategy and marketing programs for the Baltics Market. Led the team to execute marketing initiatives that optimize user experience and support growth."
                },
                {
                    company: "Samsung Electronics Baltics",
                    date: "April 2018 - May 2022",
                    role: "Head of Online business and e-commerce",
                    desc: "Leading strategic projects to enhance Samsung's online customer experience and engagement. Launching Digital solutions and managing global Digital projects locally."
                },
                {
                    company: "Lattelecom",
                    date: "August 2016 - February 2018",
                    role: "Head of e-commerce",
                    desc: "Management of the E-commerce department and retail shopping platform. Collaboration to optimize e-commerce growth and profitability."
                }
            ]
        },
        education: {
            title: "Education",
            items: [
                {
                    school: "Rīga Stradiņš University",
                    degree: "Master's degree, Digital Strategy and Artificial Intelligence Management",
                    date: "2025 - 2027"
                },
                {
                    school: "Riga Business School",
                    degree: "Master of Business Administration (MBA), Marketing",
                    date: "2017 - 2020"
                },
                {
                    school: "Latvijas Universitate",
                    degree: "Master's degree, Finance",
                    date: "2008 - 2010"
                }
            ]
        },
        skills: {
            title: "Skills & Languages",
            topSkills: "Top Skills",
            list: ["Competitive Landscape", "Interpersonal Communication", "Team Motivation", "E-Commerce Strategy", "Digital Marketing", "AI Innovation"],
            languages: "Languages",
            langs: [
                { name: "Latvian", level: "Native/Bilingual" },
                { name: "English", level: "Professional" },
                { name: "Russian", level: "Professional" }
            ]
        },
        cta: {
            heading: "Let's Create Something Great",
            text: "I believe that the best results come when the right people meet.",
            highlight: "Sazinies ar mani, ja tavas vērtības sakrīt ar manējām.", // CTA is always Latvian as requested
            emailBtn: "Email Me",
            linkedinBtn: "LinkedIn Profile"
        }
    },
    lv: {
        nav: {
            about: "Par mani", experience: "Pieredze", education: "Izglītība", contact: "Sazināties"
        },
        hero: {
            role: "E-Komercija, Digitālais Mārketings un AI Inovācijas",
            location: "Rīga, Latvija"
        },
        about: {
            title: "Kopsavilkums",
            p1: "Latvijas Mobilā Telefona e-komercijas nodaļā mana galvenā uzmanība pievērsta izaugsmes mārketinga stratēģiju izmantošanai un klientu pieredzes uzlabošanai, veicinot gan B2C, gan B2B tirgus segmentu attīstību. Pēdējais gads ir veltīts transformējošu e-komercijas iniciatīvu vadīšanai.",
            p2: "Iepriekš, vadot Direct-To-Consumer operācijas uzņēmumā Samsung Electronics Baltics, es vadīju komandu lietotāju pieredzes optimizācijā un iegūšanas plānu veicināšanā, kas bija būtiski augstu izaugsmes mērķu sasniegšanai. Šis amats izkopa manu spēju izstrādāt un vadīt visaptverošas digitālā mārketinga stratēģijas."
        },
        experience: {
            title: "Pieredze",
            jobs: [
                {
                    company: "Latvijas Mobilais Telefons SIA",
                    date: "Jūnijs 2023 - Pašlaik",
                    role: "E-komercijas vadītāja",
                    desc: "Izaugsmes veicināšana B2C un B2B sektoros, stratēģiski ieviešot e-komercijas iniciatīvas."
                },
                {
                    company: "Samsung Electronics Baltics",
                    date: "5 gadi 2 mēneši",
                    role: "DTC (Direct-To-Consumer) operāciju vadītāja",
                    desc: "DTC stratēģijas un mārketinga programmu plānošana un vadība Baltijas tirgū. Komandas vadīšana lietotāju pieredzes optimizācijā."
                },
                {
                    company: "Samsung Electronics Baltics",
                    date: "Aprīlis 2018 - Maijs 2022",
                    role: "Tiešsaistes biznesa un e-komercijas vadītāja",
                    desc: "Stratēģisko projektu vadīšana, lai uzlabotu Samsung tiešsaistes klientu pieredzi un iesaisti. Globālo digitālo projektu ieviešana vietējā tirgū."
                },
                {
                    company: "Lattelecom",
                    date: "Augusts 2016 - Februāris 2018",
                    role: "E-komercijas vadītāja",
                    desc: "E-komercijas nodaļas un mazumtirdzniecības platformas vadība. Sadarbība ar partneriem izaugsmes un rentabilitātes optimizēšanai."
                }
            ]
        },
        education: {
            title: "Izglītība",
            items: [
                {
                    school: "Rīgas Stradiņa universitāte",
                    degree: "Maģistra grāds, Digitālā stratēģija un Mākslīgā intelekta vadība",
                    date: "2025 - 2027"
                },
                {
                    school: "Rīgas Biznesa skola (RBS)",
                    degree: "Biznesa vadības maģistrs (MBA), Mārketings",
                    date: "2017 - 2020"
                },
                {
                    school: "Latvijas Universitāte",
                    degree: "Maģistra grāds, Finanses",
                    date: "2008 - 2010"
                }
            ]
        },
        skills: {
            title: "Prasmes un Valodas",
            topSkills: "Galvenās Prasmes",
            list: ["Konkurences Vides Analīze", "Starppersonu Komunikācija", "Komandas Motivēšana", "E-komercijas Stratēģija", "Digitālais Mārketings", "AI Inovācijas"],
            languages: "Valodas",
            langs: [
                { name: "Latviešu", level: "Dzimtā" },
                { name: "Angļu", level: "Brīvi" },
                { name: "Krievu", level: "Brīvi" }
            ]
        },
        cta: {
            heading: "Radīsim ko lielisku kopā",
            text: "Es ticu, ka vislabākie rezultāti rodas tad, kad satiekas īstie cilvēki.",
            highlight: "Sazinies ar mani, ja tavas vērtības sakrīt ar manējām.",
            emailBtn: "Rakstīt E-pastu",
            linkedinBtn: "LinkedIn Profils"
        }
    }
};

function useIntersectionObserver() {
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
        
        return () => observer.disconnect();
    });
}

const App = () => {
    const [lang, setLang] = useState('en');
    const t = cvData[lang];

    useIntersectionObserver();

    // Re-initialize icons when component updates (language change)
    useEffect(() => {
        if (window.lucide) window.lucide.createIcons();
    });

    return (
        <React.Fragment>
            <nav className="glass-nav">
                <div className="nav-content">
                    <span className="logo">AZ.</span>
                    <div className="nav-links">
                        <a href="#about" className="nav-item">{t.nav.about}</a>
                        <a href="#experience" className="nav-item">{t.nav.experience}</a>
                        <a href="#education" className="nav-item">{t.nav.education}</a>
                        <div className="lang-toggle">
                            <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
                            <button className={`lang-btn ${lang === 'lv' ? 'active' : ''}`} onClick={() => setLang('lv')}>LV</button>
                        </div>
                        <a href="#contact" className="btn-primary">{t.nav.contact}</a>
                    </div>
                </div>
            </nav>

            <main>
                <section id="hero" className="hero fade-up">
                    <div className="hero-content">
                        <h1 className="title">Agnese Zeile</h1>
                        <h2 className="subtitle">{t.hero.role}</h2>
                        <div className="location">
                            <i data-lucide="map-pin"></i> {t.hero.location}
                        </div>
                    </div>
                </section>

                <section id="about" className="section fade-up">
                    <h3 className="section-title">{t.about.title}</h3>
                    <div className="glass-card">
                        <p>{t.about.p1}</p>
                        <p>{t.about.p2}</p>
                    </div>
                </section>

                <section id="experience" className="section fade-up">
                    <h3 className="section-title">{t.experience.title}</h3>
                    <div className="timeline">
                        {t.experience.jobs.map((job, idx) => (
                            <div className="timeline-item" key={idx}>
                                <div className="timeline-dot"></div>
                                <div className="glass-card">
                                    <div className="card-header">
                                        <h4>{job.company}</h4>
                                        <span className="date">{job.date}</span>
                                    </div>
                                    <h5 className="role">{job.role}</h5>
                                    <p>{job.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="grid-2-col">
                    <section id="education" className="section fade-up">
                        <h3 className="section-title">{t.education.title}</h3>
                        {t.education.items.map((edu, idx) => (
                            <div className={`glass-card ${idx > 0 ? 'mt-4' : ''}`} key={idx}>
                                <h4>{edu.school}</h4>
                                <p className="degree" style={{color: 'var(--text-secondary)', margin: '0.5rem 0'}}>{edu.degree}</p>
                                <span className="date">{edu.date}</span>
                            </div>
                        ))}
                    </section>

                    <section id="skills" className="section fade-up">
                        <h3 className="section-title">{t.skills.title}</h3>
                        <div className="glass-card">
                            <h5 className="mb-2">{t.skills.topSkills}</h5>
                            <div className="tags">
                                {t.skills.list.map((skill, idx) => (
                                    <span className="tag" key={idx}>{skill}</span>
                                ))}
                            </div>

                            <h5 className="mt-4 mb-2">{t.skills.languages}</h5>
                            <div className="language-list">
                                {t.skills.langs.map((l, idx) => (
                                    <div className="lang-item" key={idx}>
                                        <span>{l.name}</span>
                                        <span className="proficiency">{l.level}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>

                <section id="contact" className="cta-section fade-up">
                    <div className="glass-card cta-card">
                        <h2 className="cta-heading">{t.cta.heading}</h2>
                        <p className="cta-text">{t.cta.text}</p>
                        <div className="cta-highlight">
                            "{t.cta.highlight}"
                        </div>
                        
                        <div className="contact-links">
                            <a href="mailto:zeileagnese@gmail.com" className="btn-primary">
                                <i data-lucide="mail"></i> {t.cta.emailBtn}
                            </a>
                            <a href="https://www.linkedin.com/in/agnese-zeile" target="_blank" className="btn-secondary">
                                <i data-lucide="linkedin"></i> {t.cta.linkedinBtn}
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <footer>
                <p>&copy; 2026 Agnese Zeile. All rights reserved.</p>
            </footer>
        </React.Fragment>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
