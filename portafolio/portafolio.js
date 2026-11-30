import * as projects from './portafolio/projects.js';

const divProjects = document.getElementById('projects');

async function refresh() {
    const request = await projects.getPublicProjects("267826");
    const projectList = Array.isArray(request) ? request : request?.projects;
    if (projectList) {
        
        divProjects.innerHTML = '';

        projectList.forEach(project => {
            const divProject = document.createElement("div");
            divProject.classList.add("project");
            divProject.id = project._id;
            
            let techItems = ""

            if (project.technologies.length != 0) {
                techItems = "<p><strong>technologies:</strong></p> \n <div class=\"projects-section\"><ul>"
                techItems += (project.technologies)
                .map(tech => `<li>${tech}</li>`)
                .join('');
                techItems += "</ul></div>"
            }


            divProject.innerHTML = `
                <h3>${project.title}</h3>
                <img src="${project.images[0]}" alt="${project.title}" loading="lazy">
                <p class="description">${project.description || ''}</p>
                
                ${techItems}

                <div class="repository">
                    you can find the repository at <a href=${project.repository}>${project.repository}</a>!
                </div>
            `;
            
            divProjects.appendChild(divProject);
        });
    }   
}
refresh();
