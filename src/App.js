function Portfolio() {
  const [activeSection, setActiveSection] = React.useState('home');

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack web application with React, Node.js, and MongoDB',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      image: 'https://via.placeholder.com/300x200/4f46e5/ffffff?text=E-Commerce'
    },
    {
      title: 'Task Management App',
      description: 'Mobile-first task management application with real-time updates',
      tech: ['React Native', 'Firebase', 'Redux'],
      image: 'https://via.placeholder.com/300x200/059669/ffffff?text=Task+App'
    },
    {
      title: 'Data Visualization Dashboard',
      description: 'Interactive dashboard for business analytics and reporting',
      tech: ['Python', 'Django', 'D3.js', 'PostgreSQL'],
      image: 'https://via.placeholder.com/300x200/dc2626/ffffff?text=Dashboard'
    }
  ];

  const skills = [
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'Node.js', level: 75 },
    { name: 'SQL', level: 70 },
    { name: 'AWS', level: 65 }
  ];

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ];

  const renderHome = () => React.createElement('section', 
    { style: { textAlign: 'center', padding: '100px 20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' } },
    React.createElement('img', {
      src: 'https://via.placeholder.com/150/ffffff/667eea?text=Photo',
      style: { width: '150px', height: '150px', borderRadius: '50%', margin: '0 auto 30px', border: '4px solid white' }
    }),
    React.createElement('h1', { style: { fontSize: '3rem', marginBottom: '20px', fontWeight: 'bold' } }, 'John Developer'),
    React.createElement('p', { style: { fontSize: '1.2rem', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' } }, 'Full-Stack Developer passionate about creating innovative web solutions'),
    React.createElement('div', { style: { display: 'flex', gap: '20px', justifyContent: 'center' } },
      React.createElement('button', {
        onClick: () => setActiveSection('projects'),
        style: { padding: '12px 30px', background: 'white', color: '#667eea', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }
      }, 'View Projects'),
      React.createElement('button', {
        onClick: () => setActiveSection('contact'),
        style: { padding: '12px 30px', background: 'transparent', color: 'white', border: '2px solid white', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }
      }, 'Contact Me')
    )
  );

  const renderAbout = () => React.createElement('section',
    { style: { padding: '80px 20px', maxWidth: '800px', margin: '0 auto' } },
    React.createElement('h2', { style: { fontSize: '2.5rem', marginBottom: '30px', textAlign: 'center', color: '#333' } }, 'About Me'),
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px', alignItems: 'center' } },
      React.createElement('img', {
        src: 'https://via.placeholder.com/250/f3f4f6/667eea?text=Profile',
        style: { width: '100%', borderRadius: '10px' }
      }),
      React.createElement('div', null,
        React.createElement('p', { style: { fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '20px', color: '#555' } },
          'I am a passionate full-stack developer with 5+ years of experience building web applications. I love solving complex problems and creating user-friendly solutions.'
        ),
        React.createElement('p', { style: { fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '20px', color: '#555' } },
          'My expertise spans across modern JavaScript frameworks, backend technologies, and cloud platforms. I enjoy staying up-to-date with the latest technologies and best practices.'
        ),
        React.createElement('ul', { style: { listStyle: 'none', padding: 0 } },
          ['🎓 Computer Science Degree', '💼 5+ Years Experience', '🌍 Remote Work Ready', '🚀 Always Learning'].map((item, i) =>
            React.createElement('li', { key: i, style: { padding: '5px 0', fontSize: '1rem', color: '#667eea' } }, item)
          )
        )
      )
    )
  );

  const renderProjects = () => React.createElement('section',
    { style: { padding: '80px 20px', background: '#f8fafc' } },
    React.createElement('div', { style: { maxWidth: '1200px', margin: '0 auto' } },
      React.createElement('h2', { style: { fontSize: '2.5rem', marginBottom: '50px', textAlign: 'center', color: '#333' } }, 'My Projects'),
      React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' } },
        projects.map((project, i) =>
          React.createElement('div', {
            key: i,
            style: {
              background: 'white',
              borderRadius: '15px',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            },
            onMouseEnter: (e) => e.target.style.transform = 'translateY(-10px)',
            onMouseLeave: (e) => e.target.style.transform = 'translateY(0)'
          },
            React.createElement('img', {
              src: project.image,
              style: { width: '100%', height: '200px', objectFit: 'cover' }
            }),
            React.createElement('div', { style: { padding: '25px' } },
              React.createElement('h3', { style: { fontSize: '1.3rem', marginBottom: '10px', color: '#333' } }, project.title),
              React.createElement('p', { style: { color: '#666', marginBottom: '15px', lineHeight: '1.6' } }, project.description),
              React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '8px' } },
                project.tech.map((tech, j) =>
                  React.createElement('span', {
                    key: j,
                    style: {
                      background: '#e0e7ff',
                      color: '#4338ca',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: '500'
                    }
                  }, tech)
                )
              )
            )
          )
        )
      )
    )
  );

  const renderSkills = () => React.createElement('section',
    { style: { padding: '80px 20px', maxWidth: '800px', margin: '0 auto' } },
    React.createElement('h2', { style: { fontSize: '2.5rem', marginBottom: '50px', textAlign: 'center', color: '#333' } }, 'Skills & Technologies'),
    React.createElement('div', { style: { display: 'grid', gap: '25px' } },
      skills.map((skill, i) =>
        React.createElement('div', { key: i },
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px' } },
            React.createElement('span', { style: { fontWeight: '600', color: '#333' } }, skill.name),
            React.createElement('span', { style: { color: '#667eea' } }, skill.level + '%')
          ),
          React.createElement('div', { style: { background: '#e2e8f0', borderRadius: '10px', height: '10px', overflow: 'hidden' } },
            React.createElement('div', {
              style: {
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                height: '100%',
                width: skill.level + '%',
                borderRadius: '10px',
                transition: 'width 1s ease'
              }
            })
          )
        )
      )
    )
  );

  const renderContact = () => React.createElement('section',
    { style: { padding: '80px 20px', background: '#1e293b', color: 'white', textAlign: 'center' } },
    React.createElement('h2', { style: { fontSize: '2.5rem', marginBottom: '30px' } }, 'Get In Touch'),
    React.createElement('p', { style: { fontSize: '1.2rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' } },
      "I'm always interested in new opportunities and collaborations. Let's connect!"
    ),
    React.createElement('div', { style: { display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' } },
      React.createElement('a', {
        href: 'mailto:john@example.com',
        style: { color: 'white', textDecoration: 'none', padding: '15px 30px', background: '#667eea', borderRadius: '25px', fontWeight: 'bold' }
      }, '📧 Email Me'),
      React.createElement('a', {
        href: 'https://linkedin.com',
        style: { color: 'white', textDecoration: 'none', padding: '15px 30px', background: '#0077b5', borderRadius: '25px', fontWeight: 'bold' }
      }, '💼 LinkedIn'),
      React.createElement('a', {
        href: 'https://github.com',
        style: { color: 'white', textDecoration: 'none', padding: '15px 30px', background: '#333', borderRadius: '25px', fontWeight: 'bold' }
      }, '🐱 GitHub')
    )
  );

  const renderSection = () => {
    switch(activeSection) {
      case 'about': return renderAbout();
      case 'projects': return renderProjects();
      case 'skills': return renderSkills();
      case 'contact': return renderContact();
      default: return renderHome();
    }
  };

  return React.createElement('div', { style: { fontFamily: 'Arial, sans-serif', margin: 0, padding: 0 } },
    React.createElement('nav', {
      style: {
        position: 'fixed',
        top: 0,
        width: '100%',
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(10px)',
        padding: '15px 0',
        zIndex: 1000,
        boxShadow: '0 2px 20px rgba(0,0,0,0.1)'
      }
    },
      React.createElement('div', { style: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'center', gap: '30px', padding: '0 20px' } },
        navItems.map(item =>
          React.createElement('button', {
            key: item.id,
            onClick: () => setActiveSection(item.id),
            style: {
              background: 'none',
              border: 'none',
              color: activeSection === item.id ? '#667eea' : '#333',
              fontWeight: activeSection === item.id ? 'bold' : 'normal',
              fontSize: '16px',
              cursor: 'pointer',
              padding: '8px 16px',
              borderRadius: '20px',
              transition: 'all 0.3s ease'
            }
          }, item.label)
        )
      )
    ),
    React.createElement('main', { style: { marginTop: '70px' } },
      renderSection()
    )
  );
}

ReactDOM.render(React.createElement(Portfolio), document.getElementById('root'));