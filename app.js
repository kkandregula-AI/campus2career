
const careerMap = {
  "ai": "Learn Python, Machine Learning, Deep Learning, and Generative AI.",
  "data": "Focus on SQL, Power BI, Excel, Python, and Statistics.",
  "cloud": "Learn AWS, Azure, Docker, Kubernetes, and DevOps.",
  "cybersecurity": "Start with networking, Linux, ethical hacking, and security tools.",
  "full stack": "Learn HTML, CSS, JavaScript, React, Node.js, and databases.",
  "civil": "Focus on AutoCAD, STAAD Pro, BIM, and project management."
};

function searchCareer() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const result = document.getElementById("result");

  if (careerMap[query]) {
    result.innerHTML = careerMap[query];
  } else {
    result.innerHTML = "No direct match found. Explore AI, Cloud, Data, Full Stack, or Core Engineering domains.";
  }
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(() => console.log('Service Worker Registered'));
  });
}
