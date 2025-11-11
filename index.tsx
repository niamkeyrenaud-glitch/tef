import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

// --- MOCK DATA ---
const userData = {
    nom: 'Kouassi Jean',
    role: 'Cariste CACES R486',
    initials: 'KJ'
};

const agendaData = {
    "2026-06-11": [
        { time: '08:30', title: 'Accueil & Dépôt CV', speaker: 'Équipe GALF', type: 'accueil' },
        { time: '09:15', title: 'Cérémonie d\'ouverture', speaker: 'Direction GALF', type: 'galf' },
        { time: '10:00', title: 'Discours Ministériel', speaker: 'Ministère des Transports', type: 'ministere' },
        { time: '11:30', title: 'Formation Sécurité 1', speaker: 'Formateur Agréé', type: 'formateur' },
        { time: '12:30', title: 'Pause Déjeuner', speaker: '', type: 'pause' },
        { time: '13:30', title: 'Présentation Partenaire OR', speaker: 'Partenaire OR 1', type: 'partner-or' },
        { time: '14:00', title: 'Présentation Partenaire ARGENT', speaker: 'Partenaire ARGENT 1', type: 'partner-silver' },
        { time: '14:20', title: 'Présentation Partenaire BRONZE', speaker: 'Partenaire BRONZE 1', type: 'partner-bronze' },
        { time: '14:35', title: 'Ateliers Pratiques', speaker: 'Formateurs', type: 'formateur' },
        { time: '16:30', title: 'Fin de la journée', speaker: '', type: 'fin' },
    ],
    "2026-06-12": [
        { time: '08:30', title: 'Accueil & Networking', speaker: 'Équipe GALF', type: 'accueil' },
        { time: '09:00', title: 'Discours Ministériel', speaker: 'Ministère de l\'Emploi', type: 'ministere' },
        { time: '10:30', title: 'Formation Maintenance', speaker: 'Formateur Agréé', type: 'formateur' },
        { time: '11:30', title: 'Table Ronde: L\'avenir du métier', speaker: 'Experts du secteur', type: 'galf' },
        { time: '12:30', title: 'Pause Déjeuner', speaker: '', type: 'pause' },
        { time: '13:30', title: 'Présentation Partenaire OR', speaker: 'Partenaire OR 2', type: 'partner-or' },
        { time: '14:00', title: 'Entretiens Express', speaker: 'Entreprises Partenaires', type: 'emploi' },
        { time: '16:00', title: 'Cérémonie de clôture', speaker: 'Direction GALF', type: 'galf' },
        { time: '16:30', title: 'Fin de la conférence', speaker: '', type: 'fin' },
    ]
};

const jobsData = [
    { id: 1, title: 'Cariste Expérimenté (CACES 1, 3, 5)', company: 'LogiPlus CI', location: 'Abidjan - Vridi', tags: ['CDI', 'Temps plein'] },
    { id: 2, title: 'Magasinier Cariste', company: 'Bolloré Logistics', location: 'Abidjan - Port', tags: ['Intérim', 'Exp. 2 ans'] },
    { id: 3, title: 'Chef d\'équipe Logistique', company: 'Sanam Agro', location: 'San Pédro', tags: ['CDD', 'Management'] },
    { id: 4, title: 'Cariste débutant accepté', company: 'Supermarché Bonprix', location: 'Abidjan - Cocody', tags: ['CDI', 'Débutant'] }
];

// --- ICONS (Inline SVG) ---
const icons = {
    home: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>,
    agenda: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>,
    jobs: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>,
    profile: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
    qr: <svg width="80px" height="80px" viewBox="0 0 100 100"><path fill="#000" d="M10 10h25v25h-25z m5 5v15h15v-15z m25 0h5v5h-5z m5 0h5v5h-5z m10 0h5v5h-5z m5 0h5v5h-5z m5 0h5v5h-5z m-45 5h5v5h-5z m45 0h5v5h-5z M10 35h5v5h-5z m20 0h5v5h-5z m25-25h25v25h-25z m5 5v15h15v-15z m-30 25h5v5h-5z m-5-5h5v5h-5z m-5-5h5v5h-5z m15 5h5v5h-5z m5 0h5v5h-5z m5 0h5v5h-5z m-30 5h5v5h-5z m5 0h5v5h-5z m-5 5h5v5h-5z m25 0h5v5h-5z m15-20h5v5h-5z m-10 10h5v5h-5z m-5 5h5v5h-5z m-5 5h5v5h-5z m-5 5h5v5h-5z m-5-10h5v5h-5z m35 15h5v5h-5z m-5 0h5v5h-5z m-5 0h5v5h-5z m-10 0h5v5h-5z m-20 5h5v5h-5z m5-5h5v5h-5z m-10 5h5v5h-5z m40-5h5v5h-5z M10 60h25v25h-25z m5 5v15h15v-15z m25-25h5v5h-5z m-5 5h5v5h-5z m5 5h5v5h-5z m5-5h5v5h-5z m-10-5h5v5h-5z m20 15h5v5h-5z m5 0h5v5h-5z m5 0h5v5h-5z m5 0h5v5h-5z m-20-10h5v5h-5z m20 5h5v5h-5z m-15 5h5v5h-5z m-5 5h5v5h-5z m30-15h5v5h-5z"/></svg>,
    check: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>,
    search: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line></svg>,
    chevron: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>,
    info: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>,
    file: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg>,
    ticket: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M13 5v2"></path><path d="M13 17v2"></path><path d="M13 11v2"></path></svg>,
    help: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>,
    logout: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>,
};


// --- COMPONENTS ---

const LoginScreen = ({ onLogin }) => (
    <div className="login-container">
        <div className="logo">
            <span className="galf">GALF</span> <span className="connect">Connect</span>
        </div>
        <p className="login-subtitle">Conférence nationale des caristes</p>
        <div className="login-form">
            <input className="login-input" type="text" placeholder="Numéro de téléphone ou e-mail" />
            <button className="login-button" onClick={onLogin}>Continuer</button>
        </div>
        <div className="login-footer">
            Contact : WhatsApp +225 07 13 71 08 61
        </div>
    </div>
);

const HomeScreen = () => (
    <div>
        <div className="home-header">
            <h1>Bonjour, {userData.nom.split(' ')[1]}</h1>
            <p>Bienvenue à GALF Connect</p>
        </div>
        <div className="card ticket-card">
            <div className="qr-code">{icons.qr}</div>
            <div className="ticket-info">
                <h2>Votre Billet d'Entrée</h2>
                <p>Valide pour les 11 & 12 juin 2026</p>
            </div>
        </div>
        <div className="card status-card">
            <div className="status-icon">{icons.check}</div>
            <div className="status-info">
                <h2>CV Validé & Prêt</h2>
                <p>Votre QR "CV OK" est disponible.</p>
            </div>
        </div>
        <div className="card session-card">
            <h2>À venir</h2>
            <div className="session-details">
                <h3>09:15 - Cérémonie d'ouverture</h3>
                <p>Par la Direction GALF</p>
            </div>
        </div>
    </div>
);

const AgendaScreen = () => {
    const [activeDay, setActiveDay] = useState('2026-06-11');
    return (
        <div>
            <h1 className="screen-header">Programme</h1>
            <div className="agenda-tabs">
                <button className={`tab-button ${activeDay === '2026-06-11' ? 'active' : ''}`} onClick={() => setActiveDay('2026-06-11')}>Mardi 11 Juin</button>
                <button className={`tab-button ${activeDay === '2026-06-12' ? 'active' : ''}`} onClick={() => setActiveDay('2026-06-12')}>Mercredi 12 Juin</button>
            </div>
            <div className="timeline">
                {agendaData[activeDay].map(item => (
                    <div key={item.time + item.title} className={`timeline-item ${item.type}`}>
                        <div className="timeline-time">{item.time}</div>
                        <div className="timeline-content">
                            <div className="timeline-marker"></div>
                            <h3>{item.title}</h3>
                            {item.speaker && <p>{item.speaker}</p>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const JobsScreen = () => (
    <div>
        <h1 className="screen-header">Offres d'emploi</h1>
        <div className="search-bar">
            {icons.search}
            <input type="text" placeholder="Rechercher un poste, une entreprise..." />
        </div>
        <div>
            {jobsData.map(job => (
                <div key={job.id} className="job-card">
                    <div className="job-header">
                        <div>
                            <h2>{job.title}</h2>
                            <p>{job.company} • {job.location}</p>
                        </div>
                    </div>
                    <div className="job-tags">
                        {job.tags.map(tag => <span key={tag} className="job-tag">{tag}</span>)}
                    </div>
                    <button className="job-apply-button" onClick={() => alert(`Candidature pour "${job.title}" envoyée !`)}>Postuler</button>
                </div>
            ))}
        </div>
    </div>
);

const ProfileScreen = ({ onLogoutRequest }) => (
    <div>
        <div className="profile-header">
            <div className="profile-avatar">{userData.initials}</div>
            <h1>{userData.nom}</h1>
            <p>{userData.role}</p>
        </div>
        <div className="profile-menu">
            <div className="profile-menu-item">
                {icons.info}
                <span>Mes informations</span>
                <span className="chevron">{icons.chevron}</span>
            </div>
            <div className="profile-menu-item">
                {icons.file}
                <span>Mon CV (PDF)</span>
                <span className="chevron">{icons.chevron}</span>
            </div>
            <div className="profile-menu-item">
                {icons.ticket}
                <span>Mon Billet</span>
                <span className="chevron">{icons.chevron}</span>
            </div>
            <div className="profile-menu-item">
                {icons.help}
                <span>Centre d'aide</span>
                <span className="chevron">{icons.chevron}</span>
            </div>
            <div className="profile-menu-item" onClick={onLogoutRequest}>
                {icons.logout}
                <span>Se déconnecter</span>
                <span className="chevron">{icons.chevron}</span>
            </div>
        </div>
    </div>
);

const BottomNav = ({ activeScreen, setActiveScreen }) => {
    const navItems = [
        { id: 'home', label: 'Accueil', icon: icons.home },
        { id: 'agenda', label: 'Agenda', icon: icons.agenda },
        { id: 'jobs', label: 'Emploi', icon: icons.jobs },
        { id: 'profile', label: 'Profil', icon: icons.profile }
    ];

    return (
        <nav className="bottom-nav">
            {navItems.map(item => (
                <div
                    key={item.id}
                    className={`nav-item ${activeScreen === item.id ? 'active' : ''}`}
                    onClick={() => setActiveScreen(item.id)}
                    role="button"
                    aria-label={item.label}
                >
                    {item.icon}
                    <span>{item.label}</span>
                </div>
            ))}
        </nav>
    );
};

const LogoutConfirmationDialog = ({ onConfirm, onCancel }) => (
    <div className="modal-overlay">
        <div className="modal-content">
            <h2>Déconnexion</h2>
            <p>Êtes-vous sûr de vouloir vous déconnecter ?</p>
            <div className="modal-actions">
                <button className="modal-button secondary" onClick={onCancel}>Annuler</button>
                <button className="modal-button primary" onClick={onConfirm}>Confirmer</button>
            </div>
        </div>
    </div>
);


const App = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeScreen, setActiveScreen] = useState('home');
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

    if (!isLoggedIn) {
        return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
    }
    
    const handleLogoutConfirm = () => {
        setIsLoggedIn(false);
        setShowLogoutConfirm(false);
    };

    return (
        <div className="app-container">
            <main className="content">
                {activeScreen === 'home' && <HomeScreen />}
                {activeScreen === 'agenda' && <AgendaScreen />}
                {activeScreen === 'jobs' && <JobsScreen />}
                {activeScreen === 'profile' && <ProfileScreen onLogoutRequest={() => setShowLogoutConfirm(true)}/>}
            </main>
            <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
            {showLogoutConfirm && <LogoutConfirmationDialog onConfirm={handleLogoutConfirm} onCancel={() => setShowLogoutConfirm(false)} />}
        </div>
    );
};

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<App />);