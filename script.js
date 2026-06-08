  const RESUME_URL = "https://drive.google.com/file/d/147zgG3WrwsSX8A9dAPKYb0Rx5UJd3ReT/view?usp=drivesdk";
  
  function openResume() {
    window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
  }
  
  function scrollToProjects() {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  
  const resumeBtn = document.getElementById('resumeBtn');
  const heroResumeBtn = document.getElementById('heroResumeBtn');
  if (resumeBtn) resumeBtn.addEventListener('click', openResume);
  if (heroResumeBtn) heroResumeBtn.addEventListener('click', openResume);
  
  const viewProjectsBtn = document.getElementById('viewProjectsBtn');
  if (viewProjectsBtn) viewProjectsBtn.addEventListener('click', scrollToProjects);
  
  const form = document.getElementById('messageForm');
  const feedbackDiv = document.getElementById('formFeedback');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('nameInput').value.trim();
      const email = document.getElementById('emailInput').value.trim();
      const message = document.getElementById('msgInput').value.trim();
      
      if (!name || !email || !message) {
        feedbackDiv.style.color = "#b91c1c";
        feedbackDiv.innerHTML = "Please fill all fields before sending.";
        setTimeout(() => { feedbackDiv.innerHTML = ""; }, 2500);
        return;
      }
      if (!email.includes('@')) {
        feedbackDiv.style.color = "#b91c1c";
        feedbackDiv.innerHTML = "Please enter a valid email address.";
        setTimeout(() => { feedbackDiv.innerHTML = ""; }, 2500);
        return;
      }
      
      feedbackDiv.style.color = "#0d9488";
      feedbackDiv.innerHTML = `Thanks ${name}! Your message has been sent. I'll get back to you soon.`;
      form.reset();
      setTimeout(() => { feedbackDiv.innerHTML = ""; }, 3500);
    });
  }